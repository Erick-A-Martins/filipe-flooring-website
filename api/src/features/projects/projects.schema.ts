import * as z from "zod";

export const createProjectBody = z.object({
    title: z.string().trim().min(1).max(100),
});

export const reorderProjectMediaBody = z.object({
    mediaIds: z.array(z.string().min(1)).min(1),
});

export const updateProjectBody = z.object({
    title: z.string().trim().min(1).max(100).optional(),
    status: z.enum(["draft", "published"]).optional(),
}).refine(
    (value) => value.title !== undefined || value.status !== undefined,
    { message: "Provide a title or status to update" },
);

export const reorderProjectsBody = z.object({
    projectIds: z.array(z.string().min(1)).min(1).max(100),
});

const mediaContentType = z.enum(["image/webp", "video/mp4"]);

export const requestUploadBody = z.object({
    contentType: mediaContentType,
    size: z.number().int().positive(),
});

export const confirmUploadBody = z.object({
    mediaId: z.uuid(),
    contentType: mediaContentType,
});
