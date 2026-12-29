import * as z from "zod";

export const createProjectBody = z.object({
    title: z.string().trim().min(1).max(100),
});

export const reorderProjectMediaBody = z.object({
    mediaIds: z.array(z.string().min(1)).min(1),
});
