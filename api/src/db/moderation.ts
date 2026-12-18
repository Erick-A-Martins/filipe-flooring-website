import { db, TABLE } from "./client";
import { GetCommand, QueryCommand, TransactWriteCommand, type TransactWriteCommandInput } from "@aws-sdk/lib-dynamodb";
import { decodeCursor, encodeCursor, getStats, groupOf, type Rating } from "./reviews";

export type ModerationStatus = "pending" | "approved" | "rejected";
export type ModerationAction = "approve" | "reject" | "restore";

export const REJECTED_RETENTION_DAYS = 30

export class ReviewNotFoundError extends Error {}
export class InvalidTransitionError extends Error {}

const toDb = (s: ModerationStatus) => s.toUpperCase();
const toApi = (s: string) => s.toLowerCase() as ModerationStatus;
const nowSeconds = () => Math.floor(Date.now() / 1000);

const transitions: Record<ModerationAction, { from: ModerationStatus[]; to: ModerationStatus }> = {
    approve: { from: ["pending"], to: "approved" },
    reject: { from: ["pending", "approved"], to: "rejected" },
    restore: { from: ["rejected"], to: "pending" },
}

// muda o status e caso necessário atualiza as estatisticas
export async function moderateReview(id: string, action: ModerationAction) {
    const key = { pk: `REVIEW#${id}` };
    const { Item } = await db.send(new GetCommand({ TableName: TABLE, Key: key, ConsistentRead: true }));
    if (!Item) throw new ReviewNotFoundError("Review not found");

    const from = toApi(Item.status);
    const { from: allowed, to } = transitions[action];
    if (!allowed.includes(from)) throw new InvalidTransitionError(`Cannot ${action} a ${from} review`);

    const rating = Item.rating as Rating;
    const now = nowSeconds();

    const values: Record<string, unknown> = {
        ":from": toDb(from),
        ":to": toDb(to),
        ":g1": `STATUS#${toDb(to)}`,
    };
    const sets = ["#s = :to", "gsi1pk = :g1"];
    const removes: string[] = [];

    if (to === "approved") {
        sets.push("gsi2pk = :g2", "gsi2sk = :sk");
        values[":g2"] = `GROUP#${groupOf(rating)}`;
        values[":sk"] = Item.gsi1sk;
    }
    if (from === "approved") removes.push("gsi2pk", "gsi2sk");
    if (to === "rejected") {
        sets.push("rejectedAt = :now", "expiresAt = :exp");
        values[":now"] = now;
        values[":exp"] = now + REJECTED_RETENTION_DAYS * 86_400;
    }
    if (from === "rejected") removes.push("rejectedAt", "expiresAt");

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

    const delta = to === "approved" ? 1 : from === "approved" ? -1 : 0;
    if (delta !== 0) {
        items.push({
            Update: {
                TableName: TABLE,
                Key: { pk: "STATS" },
                UpdateExpression: "ADD #total :d, #sum :r, #count :d",
                ExpressionAttributeNames: { "#total": "total", "#sum": "sum", "#count": `c${rating}` },
                ExpressionAttributeValues: { ":d": delta, ":r": delta * rating },
            },
        });
    }

    try {
        await db.send(new TransactWriteCommand({ TransactItems: items }));
    } catch (err) {
        if ((err as Error).name === "TransactionCanceledException") {
            throw new InvalidTransitionError("This review was changed by someone else");
        }
        throw err;
    }
}

// lista por status (usa o gsi1), escondendo as rejeitadas ja expiradas
export async function listByStatus(opts: { status: ModerationStatus; limit: number; cursor?: string | undefined }) {
    const res = await db.send(
        new QueryCommand({
            TableName: TABLE,
            IndexName: "gsi1",
            KeyConditionExpression: "#pk = :pk",
            FilterExpression: "attribute_not_exists(expiresAt) OR expiresAt > :now",
            ExpressionAttributeNames: { "#pk": "gsi1pk" },
            ExpressionAttributeValues: { ":pk": `STATUS#${toDb(opts.status)}`, ":now": nowSeconds() },
            ScanIndexForward: false,
            Limit: opts.limit,
            ExclusiveStartKey: decodeCursor(opts.cursor),
        }),
    );

    return {
        items: (res.Items ?? []).map((i) => ({
            id: i.id as string,
            name: i.name as string,
            rating: i.rating as number,
            text: i.text as string,
            createdAt: i.createdAt as string,
            status: toApi(i.status),
            expiresAt: i.expiresAt as number | undefined,
        })),
        nextCursor: res.LastEvaluatedKey ? encodeCursor(res.LastEvaluatedKey) : null,
    }
}

// conta pending/rejected por query
export async function countStatus(status: "PENDING" | "REJECTED") {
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

export async function getAdminStats() {
    const [pending, rejected, stats] = await Promise.all([
        countStatus("PENDING"),
        countStatus("REJECTED"),
        getStats(),
    ]);

    return { pending, rejected, approved: stats.total, average: stats.average }
}
