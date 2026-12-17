import type { Review } from "@/types/review";

export type ModerationStatus = "pending" | "approved" | "rejected";
export type ModerationAction = "approve" | "reject" | "restore";

export type AdminReview = Review & { status: ModerationStatus };

export type AdminStats = {
    pending: number;
    approved: number;
    rejected: number;
    average: number;
}

export type AuthStatus = "loading" | "signedOut" | "forbidden" | "signedIn";
