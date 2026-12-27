import * as z from "zod";

export const listQuery = z.object({
    filter: z.enum(["all", "5", "4", "3", "low"]).default("all"),
    limit: z.coerce.number().int().min(1).max(20).default(6),
    cursor: z.string().max(1000).optional(),
});

export type ListQuery = z.infer<typeof listQuery>;

export const createReviewBody = z.object({
    name: z.string().trim().min(2).max(60),
    rating: z.number().int().min(1).max(5),
    text: z.string().trim().min(10).max(1000),
});

export const adminListQuery = z.object({
    status: z.enum(["pending", "approved", "rejected"]),
    limit: z.coerce.number().int().min(1).max(50).default(50),
    cursor: z.string().max(1000).optional(),
});

export const actionBody = z.object({
    action: z.enum(["approve", "reject", "restore"])
});

export const bulkBody = z.object({
    action: z.enum(["approve", "reject"]),
    ids: z.array(z.string().min(1).max(64)).min(1).max(25),
});

export const createProjectBody = z.object({
    title: z.string().trim().min(1).max(100),
});
