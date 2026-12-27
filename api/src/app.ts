import { Hono } from "hono";
import { cors } from "hono/cors";
import { zValidator } from "@hono/zod-validator";
import { actionBody, adminListQuery, bulkBody, createReviewBody, listQuery } from "./schemas";
import {
    BadCursorError,
    createReview,
    getStats,
    listReviews,
} from "./db/reviews";
import { requireAdmin } from "./auth";
import {
    getAdminStats,
    InvalidTransitionError,
    listByStatus,
    moderateReview,
    ReviewNotFoundError
} from "./db/moderation";
import { projectsRoutes } from "./features/projects/projects.routes";

type ReviewService = {
    listReviews: typeof listReviews;
    getStats: typeof getStats;
    createReview: typeof createReview;
};

export function createApp(service: ReviewService = { listReviews, getStats, createReview },) {
    const app = new Hono();
    const admin = new Hono();

    app.use("*", cors({
        origin: process.env.ALLOWED_ORIGIN ?? "http://localhost:5173",
        allowMethods: ["GET", "POST", "PATCH", "OPTIONS"],
        allowHeaders: ["Content-Type", "Authorization"],
    }));

    // rotas de admin
    admin.use("*", requireAdmin);
    admin.route("/", projectsRoutes);

    admin.get("/stats", async (c) => c.json(await getAdminStats()));

    admin.get("/reviews", zValidator("query", adminListQuery), async (c) =>
        c.json(await listByStatus(c.req.valid("query"))),
    );

    admin.patch("/reviews/:id", zValidator("json", actionBody), async (c) => {
        await moderateReview(c.req.param("id"), c.req.valid("json").action);
        return c.body(null, 204);
    });

    admin.post("/reviews/bulk", zValidator("json", bulkBody), async (c) => {
        const { action, ids } = c.req.valid("json");
        const results: { id: string; ok: boolean; error?: string }[] = [];

        for (const id of ids) {
            try {
                await moderateReview(id, action);
                results.push({ id, ok: true });
            } catch (err) {
                if (err instanceof ReviewNotFoundError || err instanceof InvalidTransitionError) {
                    results.push({ id, ok: false, error: err.message });
                } else {
                    throw err;
                }
            }
        }

        return c.json({ results });
    });

    app.route("/admin", admin);

    // rotas de usuarios comuns
    app.get("/health", (c) => c.json({ ok: true }));

    app.get("/reviews/stats", async (c) => c.json(await service.getStats()));

    app.get("/reviews", zValidator("query", listQuery), async (c) =>
        c.json(await service.listReviews(c.req.valid("query"))),
    );

    app.post("/reviews", zValidator("json", createReviewBody), async (c) => {
        const id = await service.createReview(c.req.valid("json"));
        return c.json({ id, status: "PENDING" }, 201);
    });

    app.onError((err, c) => {
        if (err instanceof ReviewNotFoundError) return c.json({ error: err.message }, 404);
        if (err instanceof InvalidTransitionError) return c.json({ error: err.message }, 409);
        if (err instanceof BadCursorError || err.name === "ValidationException") {
            return c.json({ error: "Invalid request" }, 400);
        }
        console.error(err);

        return c.json({ error: "Internal error" }, 500);
    });

    return app;
}

export const app = createApp();
