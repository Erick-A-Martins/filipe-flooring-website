import { Hono } from "hono";
import * as adminService from "./admin.service";
import { zValidator } from "@hono/zod-validator";
import { adminListQuery, actionBody, bulkBody } from "./reviews.schema";
import { InvalidTransitionError, ReviewNotFoundError } from "./reviews.errors";

export const reviewsAdminRoutes = new Hono();

reviewsAdminRoutes.get("/stats", async (c) => {
    return c.json(await adminService.getAdminStats());
});

reviewsAdminRoutes.get(
    "/reviews",
    zValidator("query", adminListQuery),
    async (c) => {
        return c.json(
            await adminService.listReviewByStatus(
                c.req.valid("query"),
            ),
        );
    },
);

reviewsAdminRoutes.patch(
    "/reviews/:id",
    zValidator("json", actionBody),
    async (c) => {
        await adminService.moderateReview(
            c.req.param("id"),
            c.req.valid("json").action,
        );

        return c.body(null, 204);
    },
);

reviewsAdminRoutes.post(
    "/reviews/bulk",
    zValidator("json", bulkBody),
    async (c) => {
        const { action, ids } = c.req.valid("json");
        const results: { id: string; ok: boolean; error?: string }[] = [];

        for (const id of ids) {
            try {
                await adminService.moderateReview(id, action);
                results.push({ id, ok: true });
            } catch (error) {
                if (
                    error instanceof ReviewNotFoundError ||
                    error instanceof InvalidTransitionError
                ) {
                    results.push({ id, ok: false, error: error.message });
                } else {
                    throw error;
                }
            }
        }

        return c.json({ results });
    },
);
