import { SectionHeader } from "@/components";
import { Button } from "@/components/ui/button";
import { LuPenLine } from "react-icons/lu";
import { buildFilters } from "@/lib/reviews";
import { useReviewStats } from "@/hooks/useReviewStats";
import { useState } from "react";
import type { ReviewFilterValue } from "@/types/review";
import {
    HighlightBadges,
    LoadError,
    RatingSummary,
    ReviewFilters, ReviewForm,
    ReviewsList,
    ReviewsSkeleton
} from "@/pages/Reviews/components";
import { useTranslation } from "react-i18next";

export default function Reviews() {
    const { t } = useTranslation();
    const { stats, status, retry } = useReviewStats();
    const [filter, setFilter] = useState<ReviewFilterValue>("all");
    const [reviewOpen, setReviewOpen] = useState(false);

    const filters = stats ? buildFilters(stats).map((item) => ({
        ...item,
        label: item.value === "all" ? t("reviews.all") : item.label,
    })) : [];
    const total = filters.find((f) => f.value === filter)?.count ?? 0;
    const openReviewForm = () => setReviewOpen(true);

    return (
        <main className="bg-paper dark:bg-brand-900">
            <section className="mx-auto w-full max-w-[1200px] px-5 py-10 sm:px-8 xl:px-10 xl:py-14">
                <SectionHeader
                    title={t("reviews.title")}
                    description={t("reviews.description")}
                    className="flex flex-col items-center gap-3 md:items-start"
                />

                <div className="mt-8 grid gap-5 xl:mt-10 xl:grid-cols-[330px_1fr] xl:items-start xl:gap-8">
                    <div className="space-y-4">
                        {stats ? (
                            <RatingSummary stats={stats} onLeaveReview={openReviewForm} />
                        ) : (
                            <div className="h-72 animate-plus rounded-3xl bg-white ring-1 ring-black/5 dark:bg-brand-800 dark:ring-brand-700" />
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

                <Button size="lg" className="mt-8 w-full dark:bg-white dark:text-brand-900 dark:hover:bg-paper xl:hidden" onClick={openReviewForm}>
                    <LuPenLine /> {t("reviews.leaveReview")}
                </Button>

                <ReviewForm open={reviewOpen} onOpenChange={setReviewOpen} />
            </section>
        </main>
    );
}
