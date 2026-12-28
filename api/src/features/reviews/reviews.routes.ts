import { Hono } from "hono";
import * as reviewsService from "./reviews.service";
import { zValidator } from "@hono/zod-validator";
import { createReviewBody, listQuery } from "./reviews.schema";

export function createReviewsRoutes(service = reviewsService) {
const reviewsRoutes = new Hono();

reviewsRoutes.get("/reviews/stats", async (c) => {
    return c.json(await service.getStats());
});

reviewsRoutes.get(
    "/reviews",
    zValidator("query", listQuery),
    async (c) => {
        return c.json(
            await service.listReviews(c.req.valid("query")),
        );
    },
);

reviewsRoutes.post(
    "/reviews",
    zValidator("json", createReviewBody),
    async (c) => {
        const id = await service.createReview(c.req.valid("json"));

        return c.json({ id, status: "PENDING" }, 201);
});

return reviewsRoutes;
}

export const reviewsRoutes = createReviewsRoutes();
