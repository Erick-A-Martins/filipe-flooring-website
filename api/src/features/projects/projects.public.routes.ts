import { Hono } from "hono";
import * as projectsService from "./projects.service";

export const publicProjectsRoutes = new Hono();

publicProjectsRoutes.get("/projects", async (c) => {
    const projects = await projectsService.listPublishedProjects();

    return c.json({ items: projects });
});
