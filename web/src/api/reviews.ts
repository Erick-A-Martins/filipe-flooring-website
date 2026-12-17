import type { ReviewFilterValue, ReviewsPage, ReviewStats } from "@/types/review.ts";

const API_URL = import.meta.env.VITE_API_URL;

async function request<T>(
    path: string,
    init?: RequestInit,
): Promise<T> {
    const res = await fetch(`${API_URL}${path}`, init);

    if (!res.ok) {
        throw new Error(`Request failed (${res.status})`);
    }

    return res.json() as Promise<T>;
}

export function fetchStats(signal?: AbortSignal) {
    return request<ReviewStats>("/reviews/stats", { signal });
}

type FetchReviewsParams = {
    filter: ReviewFilterValue;
    limit: number;
    cursor?: string;
}

export function fetchReviews({ filter, limit, cursor }: FetchReviewsParams, signal?: AbortSignal) {
    const query = new URLSearchParams({ filter, limit: String(limit) });
    if (cursor) query.set("cursor", cursor);

    return request<ReviewsPage>(`/reviews?${query}`, { signal } );
}

export type NewReview = {
    name: string;
    rating: number;
    text: string;
}

export async function submitReview(input: NewReview) {
    return request<{ id: string; status: "PENDING" }>("/reviews", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(input),
    });
}
