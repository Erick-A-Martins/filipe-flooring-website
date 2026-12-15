import type { ReviewFilter, ReviewStats } from "@/types/review.ts";

export function buildFilters({ total, distribution: d }: ReviewStats): ReviewFilter[] {
    return [
        { value: "all", label: "All", count: total },
        { value: "5", label: "5", star: true, count: d[5] },
        { value: "4", label: "4", star: true, count: d[4] },
        { value: "3", label: "3", star: true, count: d[3] },
        { value: "low", label: "≤ 2", star: true, count: d[2] + d[1] },
    ];
}
