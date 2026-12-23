import type { ReviewFilterValue } from "@/types/review";
import { useReviews } from "@/hooks/useReviews";
import { ReviewsSkeleton } from "@/pages/Reviews/components/ReviewsSkeleton";
import { LoadError } from "@/pages/Reviews/components/LoadError";
import { ReviewsFeed } from "@/pages/Reviews/components/ReviewsFeed";

type ReviewsListProps = {
    filter: ReviewFilterValue;
    total: number;
};

export function ReviewsList({ filter, total }: ReviewsListProps) {
    const { items, status, hasMore, loadingMore, loadMoreFailed, loadMore, retry } = useReviews(filter);

    if (status === "loading") return <ReviewsSkeleton />
    if (status === "error") return  <LoadError onRetry={retry} />
    if (items.length === 0) {
        return <p className="py-10 text-center text-gray-muted-200 dark:text-paper/70">No reviews in this category yet.</p>
    }

    return (
        <ReviewsFeed
            reviews={items}
            total={total}
            hasMore={hasMore}
            loadingMore={loadingMore}
            loadMoreFailed={loadMoreFailed}
            onLoadMore={loadMore}
        />
    );
}
