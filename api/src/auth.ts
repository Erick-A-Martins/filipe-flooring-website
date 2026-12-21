import { defineMiddleware } from "hono/handler";
import { CognitoJwtVerifier } from "aws-jwt-verify";

const createVerifier = () =>
    CognitoJwtVerifier.create({
        userPoolId: process.env.COGNITO_USER_POOL_ID ?? "",
        clientId: process.env.COGNITO_CLIENT_ID ?? "",
        tokenUse: "access",
    });

let verifier: ReturnType<typeof createVerifier> | undefined;

export const requireAdmin = defineMiddleware(async (c, next) => {
    const token = c.req.header("Authorization")?.replace(/^Bearer /, "");
    if (!token) return c.json({ error: "Unauthorized" }, 401);

    if (process.env.AUTH_MODE === "dev" && !process.env.AWS_LAMBDA_FUNCTION_NAME) {
        const expected = process.env.DEV_ADMIN_TOKEN;
        if (!expected || token !== expected) return c.json({ error: "Unauthorized" }, 401);
        return next();
    }

    try {
        verifier ??= createVerifier();
        const payload = await verifier.verify(token);
        const groups = (payload["cognito:groups"] as string[] | undefined) ?? [];
        if (!groups.includes("admins")) return c.json({ error: "Forbidden" }, 403);
    } catch {
        return c.json({ error: "Unauthorized" }, 401);
    }

    await next();
});
