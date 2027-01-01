import { Hono } from "hono";
import { zValidator } from "@hono/zod-validator";
import {
    confirmUploadBody,
    createProjectBody,
    reorderProjectMediaBody,
    reorderProjectsBody,
    requestUploadBody,
    updateProjectBody
} from "./projects.schema";
import * as projectsService from "./projects.service";
import {
    InvalidProjectMediaOrderError,
    InvalidProjectOrderError,
    ProjectNotFoundError,
    UnsupportedProjectMediaError
} from "./projects.service";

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

projectsRoutes.patch(
    "/projects/order",
    zValidator("json", reorderProjectsBody),
    async (c) => {
        try {
            await projectsService.reorderProjects(c.req.valid("json").projectIds);
            return c.body(null, 204);
        } catch (error) {
            if (error instanceof InvalidProjectOrderError) {
                return c.json({ error: error.message }, 400);
            }

            throw error;
        }
    },
);

projectsRoutes.patch(
    "/projects/:projectId/media/order",
    zValidator("json", reorderProjectMediaBody),
    async (c) => {
        try {
            await projectsService.reorderMedia(
                c.req.param("projectId"),
                c.req.valid("json").mediaIds,
            );

            return c.body(null, 204);
        } catch (error) {
            if (error instanceof InvalidProjectMediaOrderError) {
                return c.json({ error: error.message }, 400);
            }

            if (error instanceof ProjectNotFoundError) {
                return c.json({ error: error.message }, 404);
            }

            throw error;
        }
    },
);

projectsRoutes.delete("/projects/:projectId", async (c) => {
    try {
        await projectsService.deleteProject(c.req.param("projectId"));
        return c.body(null, 204);
    } catch (error) {
        if (error instanceof ProjectNotFoundError) {
            return c.json({ error: error.message }, 404);
        }

        throw error;
    }
});

projectsRoutes.patch(
    "/projects/:projectId",
    zValidator("json", updateProjectBody),
    async (c) => {
        const project = await projectsService.updateProject(
            c.req.param("projectId"),
            c.req.valid("json"),
        );

        return c.json(project);
    },
);

projectsRoutes.post(
    "/projects/:projectId/media/upload-url",
    zValidator("json", requestUploadBody),
    async (c) => {
        const { contentType, size } = c.req.valid("json");

        try {
            return c.json(await projectsService.requestUpload(c.req.param("projectId"), contentType, size));
        } catch (error) {
            if (error instanceof UnsupportedProjectMediaError) return c.json({ error: error.message }, 400);
            if (error instanceof ProjectNotFoundError) return c.json({ error: error.message }, 404);
            throw error;
        }
    },
);

projectsRoutes.post(
    "/projects/:projectId/media/confirm",
    zValidator("json", confirmUploadBody),
    async (c) => {
        const { mediaId, contentType } = c.req.valid("json");

        try {
            return c.json(await projectsService.confirmUpload(c.req.param("projectId"), mediaId, contentType), 201);
        } catch (error) {
            if (error instanceof UnsupportedProjectMediaError) return c.json({ error: error.message }, 400);
            if (error instanceof ProjectNotFoundError) return c.json({ error: error.message }, 404);
            throw error;
        }
    },
);
