import type { AdminReview, ModerationAction, ModerationStatus } from "@/types/moderation.ts";
import { useCallback, useEffect, useState } from "react";
import { fetchAdminReviews, HttpError, moderateBulk, moderateOne } from "@/api/admin.ts";

export function useAdminReviews(
    token: string,
    tab: ModerationStatus,
    onChanged: () => void,
    onUnauthorized: () => void,
) {
    const [items, setItems] = useState<AdminReview[]>([]);
    const [cursor, setCursor] = useState<string | null>(null);
    const [status, setStatus] = useState<"loading" | "ready" | "error">("loading");
    const [loadingMore, setLoadingMore] = useState(false);
    const [busyIds, setBusyIds] = useState<Set<string>>(new Set());
    const [actionError, setActionError] = useState<string | null>(null);
    const [attempt, setAttempt] = useState(0);

    const beginTabLoad = useCallback(() => {
        setItems([]);
        setCursor(null);
        setStatus("loading");
        setActionError(null);
    }, []);

    const retry = useCallback(() => {
        setStatus("loading");
        setAttempt((n) => n + 1);
    }, []);

    useEffect(() => {
        const controller = new AbortController();
        // setStatus("loading");
        // setActionError(null);

        fetchAdminReviews(token, { status: tab }, controller.signal)
            .then((page) => {
                setItems(page.items);
                setCursor(page.nexCursor);
                setStatus("ready");
            })
            .catch((err) => {
                if (controller.signal.aborted) return;
                if (err instanceof HttpError && err.status === 401) return onUnauthorized();
                setStatus("error");
            })

        return () => controller.abort();
    }, [token, tab, attempt, onUnauthorized]);

    async function loadMore() {
        if (cursor === null || loadingMore) return;
        setLoadingMore(true);

        try {
            const page = await fetchAdminReviews(token, { status: tab, cursor });
            setItems((prev) => [...prev, ...page.items]);
            setCursor(page.nexCursor);
        } catch {
            setActionError("Couldn't load more reviews.");
        } finally {
            setLoadingMore(false);
        }
    }

    function setBusy(ids: string[], busy: boolean) {
        setBusyIds((prev) => {
            const next = new Set(prev);
            ids.forEach((id) => (busy ? next.add(id) : next.delete(id)));

            return next;
        });
    }

    // aprovar, rejeitar ou restaurar uma review
    async function moderate(action: ModerationAction, id: string) {
        setBusy([id], true);
        setActionError(null);

        try {
            await moderateOne(token, id, action);
            setItems((prev) => prev.filter((r) => r.id !== id));
            onChanged();
        } catch (err) {
            if (err instanceof HttpError && err.status === 401) return onUnauthorized();
            if (err instanceof HttpError && err.status === 409) {
                setActionError("This review was already changed. The list was refreshed.");
                retry();
            } else {
                setActionError("Couldn't update the review. Please try again.")
            }
        } finally {
            setBusy([id], false);
        }
    }

    async function moderateMany(action: "approve" | "reject", ids: string[]) {
        setBusy(ids, true);
        setActionError(null);

        try {

            const { results } = await moderateBulk(token, action, ids);
            const done = new Set(results.filter((r) => r.ok).map((r) => r.id));
            setItems((prev) => prev.filter((r) => !done.has(r.id)));
            if (done.size < ids.length) setActionError(`${ids.length - done.size} review(s) could not be updated.`);
            onChanged();

        } catch (err) {
            if (err instanceof HttpError && err.status === 401) return onUnauthorized();
            setActionError("Couldn't update the selected reviews. Please try again.");
        } finally {
            setBusy(ids, false);
        }
    }

    return {
        items, status, hasMore: cursor !== null, loadingMore, busyIds, actionError,
        dismissError: () => setActionError(null), beginTabLoad,
        loadMore, moderate, moderateMany, retry,
    }
}
