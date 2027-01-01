import type { adminListQuery, listQuery } from "./reviews.schema";
import { z } from "zod";

export type ListQuery = z.infer<typeof listQuery>;
export type AdminListQuery = z.infer<typeof adminListQuery>;

export type Rating = 1 | 2 | 3 | 4 | 5;

export type ReviewFilter = ListQuery["filter"];

export type ModerationStatus = "pending" | "approved" | "rejected";

export type ModerationAction = "approve" | "reject" | "restore";
