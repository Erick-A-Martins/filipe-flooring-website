import type { Review } from "@/types/review";
import { Button } from "@/components/ui/button";
import { LuArrowDown } from "react-icons/lu";
import { ReviewCard } from "@/pages/Reviews/components/ReviewCard";

type ReviewsFeedProps = {
    reviews: Review[];
    total: number;
    hasMore?: boolean;
    loadingMore?: boolean;
    loadMoreFailed?: boolean;
    onLoadMore?: () => void;
}

export function ReviewsFeed({
                                reviews, total, hasMore = reviews.length < total,
                                loadingMore = false, loadMoreFailed = false, onLoadMore

                            }: ReviewsFeedProps) {
    const pct = total ? (reviews.length / total) * 100 : 0;

    return (
        <div>
            <ul className="grid gap-4 sm:grid-cols-2 sm:gap-5">
                {reviews.map((review) => (
                    <li key={review.id}>
                        <ReviewCard review={review}/>
                    </li>
                ))}
            </ul>

            <div className="mt-8 text-center">
                <div aria-hidden="true"
                    className="mx-auto h-1.5 w-full max-w-64 overflow-hidden rounded-full bg-border dark:bg-brand-700">
                    <div className="h-full rounded-full bg-primary dark:bg-wood" style={{width: `${pct}%`}}/>
                </div>

                <p aria-live="polite" className="mt-2 text-sm text-gray-muted-200 dark:text-paper/70">
                    Showing <b className="text-brand-800 dark:text-wood">{reviews.length}</b> of{" "}
                    <b className="text-brand-800 dark:text-wood">{total}</b> reviews
                </p>

                {hasMore && (
                    <Button
                        variant="outline"
                        size="lg"
                        className="mt-4 w-full border-primary text-primary dark:border-wood/60 dark:text-wood dark:hover:bg-brand-800 dark:hover:text-paper sm:w-auto"
                        onClick={onLoadMore}
                        disabled={loadingMore}
                    >
                        {loadingMore ? "Loading..." : <>Load more reviews <LuArrowDown/></>}
                    </Button>
                )}

                {loadMoreFailed && (
                    <p role="alert" className="mt-3 text-sm text-destructive">
                        Couldn't load more reviews. Please try again.
                    </p>
                )}
            </div>
        </div>
    );
}
