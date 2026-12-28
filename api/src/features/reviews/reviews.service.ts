import type { ListQuery } from "./reviews.types";
import * as repository from "./reviews.repository";
import { randomUUID } from "node:crypto";

export function listReviews(query: ListQuery) {
    return repository.listApprovedReviews(query);
}

export function getStats() {
    return repository.getReviewStats();
}

export async function createReview(input: {
    name: string;
    rating: number;
    text: string;
}, createdAt = new Date().toISOString()): Promise<string> {
    const id = randomUUID();

    await repository.insertReview({
        id,
        ...input,
        createdAt,
    });

    return id;
}
