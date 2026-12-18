import type { Review } from "@/types/review";

export type ModerationStatus = "pending" | "approved" | "rejected";
export type ModerationAction = "approve" | "reject" | "restore";

export type AdminReview = Review & {
    status: ModerationStatus;
    expiresAt?: number | undefined;
};

export type AdminStats = {
    pending: number;
    approved: number;
    rejected: number;
    average: number;
}

export type AuthStatus = "loading" | "signedOut" | "forbidden" | "signedIn";
export type AdminReviewsPage = { items: AdminReview[]; nexCursor: string | null };
export type BulkResult = { id: string; ok: boolean; error?: string | undefined };
