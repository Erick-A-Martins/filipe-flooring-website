import * as repository from "./reviews.repository";
import type { AdminListQuery, ModerationAction, ModerationStatus } from "./reviews.types";
import { groupOf } from "./reviews.utils";
import { InvalidTransitionError, ReviewNotFoundError } from "./reviews.errors";

const transitions: Record<ModerationAction, { from: ModerationStatus[]; to: ModerationStatus }> = {
    approve: { from: ["pending"], to: "approved" },
    reject: { from: ["pending", "approved"], to: "rejected" },
    restore: { from: ["rejected"], to: "pending" },
}

export async function moderateReview(id: string, action: ModerationAction) {
    const review = await repository.getReviewForModeration(id);

    if (!review) {
        throw new ReviewNotFoundError("Review not found");
    }

    const from = String(review.status).toLowerCase() as ModerationStatus;
    const transition = transitions[action];

    if (!transition.from.includes(from)) {
        throw new InvalidTransitionError(`Cannot ${action} a ${from} review`);
    }

    await repository.updateReviewModeration({
        id,
        from,
        to: transition.to,
        rating: review.rating,
        group: groupOf(review.rating),
        gsi1sk: review.gsi1sk,
    });
}

export async function listReviewByStatus(query: AdminListQuery) {
    return repository.listReviewsByStatus(query);
}

export async function getAdminStats() {
    const [pending, rejected, stats] = await Promise.all([
        repository.countReviewsByStatus("PENDING"),
        repository.countReviewsByStatus("REJECTED"),
        repository.getReviewStats(),
    ]);

    return { pending, rejected, approved: stats.total, average: stats.average }
}
