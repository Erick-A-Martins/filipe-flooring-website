import { Hono } from "hono";
import { cors } from "hono/cors";
import { requireAdmin } from "./shared/auth/require-admin";
import { projectsRoutes } from "./features/projects/projects.routes";
import { reviewsAdminRoutes } from "./features/reviews/reviews-admin.routes";
import { InvalidTransitionError, ReviewNotFoundError } from "./features/reviews/reviews.errors";
import { BadCursorError } from "./features/reviews/reviews.cursor";
import { createReviewsRoutes } from "./features/reviews/reviews.routes";
import * as reviewsService from "./features/reviews/reviews.service";
import { publicProjectsRoutes } from "./features/projects/projects.public.routes";

export function createApp(service = reviewsService) {
    const app = new Hono();
    const admin = new Hono();

    app.use("*", cors({
        origin: process.env.ALLOWED_ORIGIN ?? "http://localhost:5173",
        allowMethods: ["GET", "POST", "PATCH", "DELETE", "OPTIONS"],
        allowHeaders: ["Content-Type", "Authorization"],
    }));

    // rotas de admin
    admin.use("*", requireAdmin);
    admin.route("/", reviewsAdminRoutes);
    admin.route("/", projectsRoutes);

    app.route("/", createReviewsRoutes(service));
    app.route("/", publicProjectsRoutes);
    app.route("/admin", admin);

    app.get("/health", (c) => c.json({ ok: true }));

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
