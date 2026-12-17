import { Hono } from "hono";
import { cors } from "hono/cors";
import { zValidator } from "@hono/zod-validator";
import { createReviewBody, listQuery } from "./schemas";
import { BadCursorError, createReview, getStats, listReviews } from "./db/reviews";

// export const app = new Hono();

type ReviewService = {
    listReviews: typeof listReviews;
    getStats: typeof getStats;
    createReview: typeof createReview;
};

export function createApp(service: ReviewService = { listReviews, getStats, createReview },) {
    const app = new Hono();

    app.use("*", cors({ origin: process.env.ALLOWED_ORIGIN ?? "http://localhost:5173" }));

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
        if (err instanceof BadCursorError || err.name === "ValidationException") {
            return c.json({ error: "Invalid request" }, 400);
        }
        console.error(err);

        return c.json({ error: "Internal error" }, 500);
    });

    return app;
}

export const app = createApp();
