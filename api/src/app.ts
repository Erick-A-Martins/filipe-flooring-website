import { Hono } from "hono";
import { cors } from "hono/cors";
import { zValidator } from "@hono/zod-validator";
import { actionBody, adminListQuery, bulkBody, createReviewBody, listQuery, createProjectBody } from "./schemas";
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
import { addProjectMedia, createProject, listProjects } from "./db/projects";
import { randomUUID } from "node:crypto";
import { MEDIA_BUCKET, s3 } from "./storage/s3";
import { DeleteObjectCommand, PutObjectCommand } from "@aws-sdk/client-s3";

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

    admin.post("/projects", zValidator("json", createProjectBody),
        async (c) => {
            const project = await createProject(c.req.valid("json"));
            return c.json(project, 201);
        }
    );

    admin.post("/projects/:projectId/media", async (c) => {
        const body = await c.req.parseBody();
        const file = body.file;

        if (!(file instanceof  File)) {
            return c.json({ error: "A file is required" }, 400);
        }

        const typeByMime: Record<string, "image" | "video"> = {
            "image/webp": "image",
            "video/mp4": "video",
        }

        const mediaType = typeByMime[file.type];

        if (!mediaType) {
            return c.json({ error: "Only WebP images and MP4 videos are allowed" }, 415,);
        }

        const projectId = c.req.param("projectId");
        const mediaId = randomUUID();
        const extension = mediaType === "image" ? "webp" : "mp4";
        const objectKey = `projects/${projectId}/${mediaId}.${extension}`;
        const bytes = new Uint8Array(await file.arrayBuffer());

        await s3.send(
            new PutObjectCommand({
                Bucket: MEDIA_BUCKET,
                Key: objectKey,
                Body: bytes,
                ContentType: file.type,
            }),
        );

        try {
            const media = await addProjectMedia(projectId, {
                mediaId,
                type: mediaType,
                objectKey,
                contentType: file.type,
            });

            if (!media) {
                await s3.send(
                    new DeleteObjectCommand({
                        Bucket: MEDIA_BUCKET,
                        Key: objectKey,
                    }),
                );

                return c.json({ error: "Project not found" }, 404);
            }

            return c.json(media, 201);
        } catch (error) {
            await s3.send(
                new DeleteObjectCommand({
                    Bucket: MEDIA_BUCKET,
                    Key: objectKey,
                }),
            );

            throw error;
        }
    });

    admin.get("/projects", async (c) => {
        const projects = await listProjects();
        return c.json({ items: projects });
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
