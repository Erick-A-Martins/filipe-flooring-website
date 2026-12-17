export type Rating = 1 | 2 | 3 | 4 | 5;

export type Review = {
    id: string;
    name: string;
    rating: Rating;
    text: string;
    createdAt: string;
};

export type ReviewStats = {
    average: number;
    total: number;
    distribution: Record<Rating, number>;
};

export type ReviewFilterValue = "all" | "5" | "4" | "3" | "low";

export type ReviewFilter = {
    value: ReviewFilterValue;
    label: string;
    star?: boolean;
    count: number;
};

export type ReviewsPage = {
    items: Review[];
    nextCursor: string | null;
}
