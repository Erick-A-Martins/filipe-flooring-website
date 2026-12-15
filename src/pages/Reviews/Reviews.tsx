import { SectionHeader } from "@/components";
import { Button } from "@/components/ui/button.tsx";
import { LuPenLine } from "react-icons/lu";
import { RatingSummary } from "@/pages/Reviews/components/RatingSummary.tsx";
import { reviews, reviewStats } from "@/data/reviews.mock.ts";
import { HighlightBadges } from "@/pages/Reviews/components/HighlightBadges.tsx";
import { ReviewFilters } from "@/pages/Reviews/components/ReviewFilters.tsx";
import { ReviewsFeed } from "@/pages/Reviews/components/ReviewsFeed.tsx";
import { buildFilters } from "@/lib/reviews.ts";

export default function Reviews() {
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
                        <RatingSummary stats={reviewStats} />
                        <HighlightBadges />
                    </div>

                    <div className="min-w-0 space-y-5">
                        <ReviewFilters filters={buildFilters(reviewStats)} active="all" />
                        <ReviewsFeed reviews={reviews} total={reviewStats.total} />
                    </div>
                </div>

                <Button size="lg" className="mt-8 w-full xl:hidden">
                    <LuPenLine /> Leave a Review
                </Button>
            </section>
        </main>
    );
}
