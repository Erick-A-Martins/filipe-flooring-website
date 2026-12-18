import { defineMiddleware } from "hono/handler";

export const requireAdmin = defineMiddleware(async (c, next) => {
    if (process.env.AUTH_MODE !== "dev" || process.env.AWS_LAMBDA_FUNCTION_NAME) {
        return c.json({ error: "Auth not configured" }, 503);
    }

    const token = c.req.header("Authorization")?.replace(/^Bearer /, "");
    const expected = process.env.DEV_ADMIN_TOKEN;
    if (!expected || token !== expected) return c.json({ error: "Unauthorized" }, 401);

    await next();
});
