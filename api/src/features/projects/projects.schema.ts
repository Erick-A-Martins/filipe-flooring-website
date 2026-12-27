import * as z from "zod";

export const createProjectBody = z.object({
    title: z.string().trim().min(1).max(100),
});
