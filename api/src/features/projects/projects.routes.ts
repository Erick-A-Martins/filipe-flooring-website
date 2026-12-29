import { Hono } from "hono";
import { zValidator } from "@hono/zod-validator";
import { createProjectBody } from "./projects.schema";
import * as projectsService from "./projects.service";
import { ProjectNotFoundError, UnsupportedProjectMediaError } from "./projects.service";

export const projectsRoutes = new Hono();

projectsRoutes.post(
    "/projects",
    zValidator("json", createProjectBody),
    async (c) => {
        const project = await projectsService.createProject(c.req.valid("json"));
        return c.json(project, 201);
    }
);

projectsRoutes.post(
    "/projects/:projectId/media",
    async (c) => {
        const body = await c.req.parseBody();
        const file = body.file;

        if (!(file instanceof File)) {
            return c.json({ error: "A file is required" }, 400);
        }

        try {
            const media = await projectsService.uploadMedia(
                c.req.param("projectId"),
                file,
            );

            return c.json(media, 201);
        } catch (error) {
            if (error instanceof UnsupportedProjectMediaError) {
                return c.json({ error: error.message }, 415);
            }

            if (error instanceof ProjectNotFoundError) {
                return c.json({ error: error.message }, 404);
            }

            throw error;
        }

});

projectsRoutes.get(
    "/projects",
    async (c) => {
        const projects = await projectsService.listProjects();
        return c.json({ items: projects });
});

projectsRoutes.delete(
    "/projects/:projectId/media/:mediaId",
    async (c) => {
        await projectsService.deleteMedia(
            c.req.param("projectId"),
            c.req.param("mediaId")
        );

        return c.body(null, 204);
    }
);
