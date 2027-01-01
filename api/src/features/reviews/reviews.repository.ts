import {
    GetCommand,
    PutCommand,
    QueryCommand,
    TransactWriteCommand,
    type TransactWriteCommandInput
} from "@aws-sdk/lib-dynamodb";
import type { AdminListQuery, ListQuery, ModerationStatus, Rating } from "./reviews.types";
import { decodeCursor, encodeCursor } from "./reviews.cursor";
import { REJECTED_RETENTION_DAYS } from "./reviews.constants";
import { db } from "../../db/client";

const toDbStatus = (status: ModerationStatus) => status.toUpperCase();
const toApi = (s: string) => s.toLowerCase() as ModerationStatus;
const nowSeconds = () => Math.floor(Date.now() / 1000);

const TABLE = process.env.TABLE_NAME ?? "Reviews";

export async function listApprovedReviews(query: ListQuery) {
    const byGroup = query.filter !== "all";

    const res = await db.send(
        new QueryCommand({
            TableName: TABLE,
            IndexName: byGroup ? "gsi2" : "gsi1",
            KeyConditionExpression: "#pk = :pk",
            ExpressionAttributeNames: { "#pk": byGroup ? "gsi2pk" : "gsi1pk" },
            ExpressionAttributeValues: {
                ":pk": byGroup ? `GROUP#${query.filter}` : "STATUS#APPROVED",
            },
            ScanIndexForward: false,
            Limit: query.limit,
            ExclusiveStartKey: decodeCursor(query.cursor),
        }),
    );

    return {
        items: (res.Items ?? []).map(({ id, name, rating, text, createdAt }) => ({
            id, name, rating, text, createdAt,
        })),
        nextCursor: res.LastEvaluatedKey ? encodeCursor(res.LastEvaluatedKey) : null,
    }
}

export async function getReviewStats() {
    const { Item } = await db.send(
        new GetCommand({
            TableName: TABLE,
            Key: { pk: "STATS" },
            ConsistentRead: true
        }),
    );

    const total: number = Item?.total ?? 0;
    const sum: number = Item?.sum ?? 0;

    return {
        total,
        average: total ? Math.round((sum / total) * 10) / 10 : 0,
        distribution: {
            5: Item?.c5 ?? 0,
            4: Item?.c4 ?? 0,
            3: Item?.c3 ?? 0,
            2: Item?.c2 ?? 0,
            1: Item?.c1 ?? 0,
        },
    };
}

export async function insertReview(input: {
    id: string;
    name: string;
    rating: number;
    text: string;
    createdAt: string;
}) {
    const { id, createdAt } = input;

    await db.send(
        new PutCommand({
            TableName: TABLE,
            Item: {
                pk: `REVIEW#${id}`,
                ...input,
                createdAt,
                status: "PENDING",
                gsi1pk: "STATUS#PENDING",
                gsi1sk: `${createdAt}#${id}`,
            },
            ConditionExpression: "attribute_not_exists(pk)",
        }),
    );
}

export async function getReviewForModeration(id: string) {
    const { Item } = await db.send(
        new GetCommand({
            TableName: TABLE,
            Key: { pk: `REVIEW#${id}` },
            ConsistentRead: true,
        }),
    );

    return Item ?? null;
}

export async function listReviewsByStatus(input: AdminListQuery) {
    const result = await db.send(
        new QueryCommand({
            TableName: TABLE,
            IndexName: "gsi1",
            KeyConditionExpression: "#pk = :pk",
            FilterExpression: "attribute_not_exists(expiresAt) OR expiresAt > :now",
            ExpressionAttributeNames: { "#pk": "gsi1pk" },
            ExpressionAttributeValues: { ":pk": `STATUS#${toDbStatus(input.status)}`, ":now": nowSeconds() },
            ScanIndexForward: false,
            Limit: input.limit,
            ExclusiveStartKey: decodeCursor(input.cursor),
        }),
    );

    return {
        items: (result.Items ?? []).map((i) => ({
            id: i.id as string,
            name: i.name as string,
            rating: i.rating as number,
            text: i.text as string,
            createdAt: i.createdAt as string,
            status: toApi(String(i.status)),
            expiresAt: i.expiresAt as number | undefined,
        })),
        nextCursor: result.LastEvaluatedKey
            ? encodeCursor(result.LastEvaluatedKey)
            : null,
    };
}

export async function countReviewsByStatus(
    status: "PENDING" | "REJECTED",
) {
    let count = 0;
    let lastKey: Record<string, unknown> | undefined;

    do {
        const res = await db.send(
            new QueryCommand({
                TableName: TABLE,
                IndexName: "gsi1",
                Select: "COUNT",
                KeyConditionExpression: "#pk = :pk",
                FilterExpression: "attribute_not_exists(expiresAt) OR expiresAt > :now",
                ExpressionAttributeNames: { "#pk": "gsi1pk" },
                ExpressionAttributeValues: { ":pk": `STATUS#${status}`, ":now": nowSeconds() },
                ...(lastKey && { ExclusiveStartKey: lastKey }),
            }),
        );

        count += res.Count ?? 0;
        lastKey = res.LastEvaluatedKey;
    } while (lastKey);

    return count;
}

export async function updateReviewModeration(input: {
    id: string;
    from: ModerationStatus;
    to: ModerationStatus;
    rating: Rating;
    group: string;
    gsi1sk: string;
}) {
    const key = { pk: `REVIEW#${input.id}` };
    const now = nowSeconds();
    const values: Record<string, unknown> = {
        ":from": toDbStatus(input.from),
        ":to": toDbStatus(input.to),
        ":g1": `STATUS#${toDbStatus(input.to)}`,
    };
    const sets = ["#s = :to", "gsi1pk = :g1"];
    const removes: string[] = [];

    if (input.to === "approved") {
        sets.push("gsi2pk = :g2", "gsi2sk = :sk");
        values[":g2"] = `GROUP#${input.group}`;
        values[":sk"] = input.gsi1sk;
    }
    if (input.from === "approved") removes.push("gsi2pk", "gsi2sk");
    if (input.to === "rejected") {
        sets.push("rejectedAt = :now", "expiresAt = :exp");
        values[":now"] = now;
        values[":exp"] = now + REJECTED_RETENTION_DAYS * 86_400;
    }
    if (input.from === "rejected") removes.push("rejectedAt", "expiresAt");

    const items: NonNullable<TransactWriteCommandInput["TransactItems"]> = [
        {
            Update: {
                TableName: TABLE,
                Key: key,
                UpdateExpression: `SET ${sets.join(", ")}${removes.length ? ` REMOVE ${removes.join(", ")}` : ""}`,
                ConditionExpression: "#s = :from",
                ExpressionAttributeNames: { "#s": "status" },
                ExpressionAttributeValues: values,
            },
        },
    ];

    const delta = input.to === "approved" ? 1 : input.from === "approved" ? -1 : 0;
    if (delta !== 0) {
        items.push({
            Update: {
                TableName: TABLE,
                Key: { pk: "STATS" },
                UpdateExpression: "ADD #total :d, #sum :r, #count :d",
                ExpressionAttributeNames: { "#total": "total", "#sum": "sum", "#count": `c${input.rating}` },
                ExpressionAttributeValues: { ":d": delta, ":r": delta * input.rating },
            },
        });
    }

    await db.send(new TransactWriteCommand({ TransactItems: items }));
}
