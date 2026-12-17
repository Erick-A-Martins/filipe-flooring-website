import { useEffect, useState } from "react";
import type { Review, ReviewFilterValue } from "@/types/review";
import { fetchReviews } from "@/api/reviews.ts";

const PAGE_SIZE = 6;

type Status = "loading" | "ready" | "error";

export function useReviews(filter: ReviewFilterValue) {
    const [items, setItems] = useState<Review[]>([]);
    const [cursor, setCursor] = useState<string | null>(null);
    const [status, setStatus] = useState<Status>("loading");
    const [loadingMore, setLoadingMore] = useState(false);
    const [loadMoreFailed, setLoadMoreFailed] = useState(false);
    const [attempt, setAttempt] = useState(0);

    // primeira pagina
    useEffect(() => {
        const controller = new AbortController();

        fetchReviews({ filter, limit: PAGE_SIZE }, controller.signal)
            .then((page) => {
                setItems(page.items);
                setCursor(page.nextCursor);
                setStatus("ready");
            })
            .catch(() => {
                if (!controller.signal.aborted) setStatus("error");
            });

        return () => {
            controller.abort();
        }
    }, [filter, attempt]);

    async function loadMore() {
        if (cursor === null || loadingMore) return;
        setLoadingMore(true);
        setLoadMoreFailed(false);

        try {
            const page = await fetchReviews({ filter, limit: PAGE_SIZE, cursor });
            setItems((prev) => [...prev, ...page.items]);
            setCursor(page.nextCursor);
        } catch {
            setLoadMoreFailed(true);
        } finally {
            setLoadingMore(false);
        }
    }

    function retry() {
        setStatus("loading");
        setAttempt((n) => n + 1);
    }

    return {
        items,
        status,
        hasMore: cursor !== null,
        loadingMore,
        loadMoreFailed,
        loadMore,
        retry,
    };
}
