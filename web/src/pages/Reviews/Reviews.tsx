import { SectionHeader } from "@/components";
import { Button } from "@/components/ui/button.tsx";
import { LuPenLine } from "react-icons/lu";
import { RatingSummary } from "@/pages/Reviews/components/RatingSummary.tsx";
import { HighlightBadges } from "@/pages/Reviews/components/HighlightBadges.tsx";
import { ReviewFilters } from "@/pages/Reviews/components/ReviewFilters.tsx";
import { buildFilters } from "@/lib/reviews.ts";
import { useReviewStats } from "@/hooks/useReviewStats.ts";
import { useState } from "react";
import type { ReviewFilterValue } from "@/types/review.ts";
import { LoadError } from "@/pages/Reviews/components/LoadError.tsx";
import { ReviewsSkeleton } from "@/pages/Reviews/components/ReviewsSkeleton.tsx";
import { ReviewsList } from "@/pages/Reviews/components/ReviewsList.tsx";
import { ReviewForm } from "@/pages/Reviews/components/ReviewForm.tsx";

export default function Reviews() {
    const { stats, status, retry } = useReviewStats();
    const [filter, setFilter] = useState<ReviewFilterValue>("all");
    const [reviewOpen, setReviewOpen] = useState(false);

    const filters = stats ? buildFilters(stats) : [];
    const total = filters.find((f) => f.value === filter)?.count ?? 0;
    const openReviewForm = () => setReviewOpen(true);

    return (
        <main className="bg-paper">
            <section className="mx-auto w-full max-w-[1200px] px-5 py-10 sm:px-8 xl:px-10 xl:py-14">
                <SectionHeader
                    title="Reviews & Feedback"
                    description="See what our customers are saying about FILIPE Flooring."
                    className="flex flex-col items-center gap-3 md:items-start"
                />

                <div className="mt-8 grid gap-5 xl:mt-10 xl:grid-cols-[330px_1fr] xl:items-start xl:gap-8">
                    <div className="space-y-4">
                        {stats ? (
                            <RatingSummary stats={stats} onLeaveReview={openReviewForm} />
                        ) : (
                            <div className="h-72 animate-plus rounded-3xl bg-white ring-1 ring-black/5" />
                        )}
                        <HighlightBadges />
                    </div>

                    <div className="min-w-0 space-y-5">
                        {status === "error" && <LoadError onRetry={retry} />}
                        {status === "loading" && <ReviewsSkeleton />}
                        {status === "ready" && (
                            <>
                                <ReviewFilters filters={filters} active={filter} onChange={setFilter} />
                                <ReviewsList key={filter} filter={filter} total={total} />
                            </>
                        )}
                    </div>
                </div>

                <Button size="lg" className="mt-8 w-full xl:hidden" onClick={openReviewForm}>
                    <LuPenLine /> Leave a Review
                </Button>

                <ReviewForm open={reviewOpen} onOpenChange={setReviewOpen} />
            </section>
        </main>
    );
}
