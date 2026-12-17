import { describe, expect, it, vi } from "vitest";
import { createApp } from "./app";

const reviewMock = {
    id: "review-1",
    name: "Ana Silva",
    rating: 5,
    text: "A instalação foi muito top.",
    createdAt: "2026-01-15T12:00:00.000Z",
};

const statsMock = {
    total: 1,
    average: 5,
    distribution: { 1: 0, 2: 0, 3: 0, 4: 0, 5: 1 },
};

const service = {
    listReviews: vi.fn(async () => ({
        items: [reviewMock],
        nextCursor: null,
    })),
    getStats: vi.fn(async () => statsMock),
    createReview: vi.fn(async () => "review-test"),
};

const app = createApp(service);

describe("reviews API", () => {
    it("creates a review with default pending status", async () => {
        const res = await app.request("/reviews", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                name: "Ana Silva",
                rating: 5,
                text: "A instalação foi muito top.",
            }),
        });

        expect(res.status).toBe(201);
        expect(await res.json()).toEqual({
            id: "review-test",
            status: "PENDING",
        });
        expect(service.createReview).toHaveBeenCalled();
    });

    it("lists approved reviews, newest first", async () => {
        const res = await app.request("/reviews");
        expect(res.status).toBe(200);

        const { items } = await res.json();
        expect(items).toHaveLength(1);
        expect(items[0].rating).toBe(5);
    });

    it("rejects an invalid review", async () => {
        const res = await app.request("/reviews", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ name: "A", rating: 9, text: "teste mesmo" }),
        });

        expect(res.status).toBe(400);
        expect(service.createReview).not.toHaveBeenCalled();
    });
});
