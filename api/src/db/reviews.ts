import { db, TABLE } from "./client";
import { GetCommand, PutCommand, QueryCommand } from "@aws-sdk/lib-dynamodb";
import { randomUUID } from "node:crypto";
import type { ListQuery } from "../schemas";

export type Rating = 1 | 2 | 3 | 4 | 5;
export type ReviewFilter = ListQuery["filter"];

export class BadCursorError extends Error {}

export const groupOf = (rating: Rating) => (rating <= 2 ? "low" : String(rating));

export const encodeCursor = (key: Record<string, unknown>) =>
    Buffer.from(JSON.stringify(key)).toString("base64url");

export function decodeCursor(cursor?: string) {
    if (!cursor) return undefined;

    try {
        const key = JSON.parse(Buffer.from(cursor, "base64url").toString());
        if (typeof key !== "object" || key === null) throw new Error();
        return key as Record<string, string>;
    } catch {
        throw new BadCursorError("Invalid cursor");
    }
}

// listar reviews aprovadas (com filtro sendo opcional mesmo)
export async function listReviews(opts: ListQuery) {
    const byGroup = opts.filter !== "all";

    const res = await db.send(
        new QueryCommand({
            TableName: TABLE,
            IndexName: byGroup ? "gsi2" : "gsi1",
            KeyConditionExpression: "#pk = :pk",
            ExpressionAttributeNames: { "#pk": byGroup ? "gsi2pk" : "gsi1pk" },
            ExpressionAttributeValues: {
                ":pk": byGroup ? `GROUP#${opts.filter}` : "STATUS#APPROVED",
            },
            ScanIndexForward: false,
            Limit: opts.limit,
            ExclusiveStartKey: decodeCursor(opts.cursor),
        }),
    );

    return {
        items: (res.Items ?? []).map(({ id, name, rating, text, createdAt }) => ({
            id, name, rating, text, createdAt,
        })),
        nextCursor: res.LastEvaluatedKey ? encodeCursor(res.LastEvaluatedKey) : null,
    }
}

// estatísticas: le um item
export async function getStats() {
    const { Item } = await db.send(
        new GetCommand({ TableName: TABLE, Key: { pk: "STATS" }, ConsistentRead: true }),
    );
    const total: number = Item?.total ?? 0;
    const sum: number = Item?.sum ?? 0;

    return {
        total,
        average: total ? Math.round((sum / total) * 10) / 10 : 0,
        distribution: {
            5: Item?.c5 ?? 0, 4: Item?.c4 ?? 0, 3: Item?.c3 ?? 0, 2: Item?.c2 ?? 0, 1: Item?.c1 ?? 0,
        },
    }
}

// cria uma review, sempre entra como PENDENTE
export async function createReview(
    input: { name: string; rating: number; text: string | undefined },
    createdAt = new Date().toISOString(),
): Promise<string> {
    const id = randomUUID();

    await db.send(
        new PutCommand({
            TableName: TABLE,
            Item: {
                pk: `REVIEW#${id}`,
                id,
                ...input,
                createdAt,
                status: "PENDING",
                gsi1pk: "STATUS#PENDING",
                gsi1sk: `${createdAt}#${id}`,
            },
            ConditionExpression: "attribute_not_exists(pk)",
        }),
    );

    return id;
}
