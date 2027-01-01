export class BadCursorError extends Error {}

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
