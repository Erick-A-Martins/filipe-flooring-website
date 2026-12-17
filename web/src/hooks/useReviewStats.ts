import { useEffect, useState } from "react";
import type { ReviewStats } from "@/types/review";
import { fetchStats } from "@/api/reviews";

type Status = "loading" | "ready" | "error";

export function useReviewStats() {
    const [stats, setStats] = useState<ReviewStats | null>(null);
    const [status, setStatus] = useState<Status>("loading");
    const [attempt, setAttempt] = useState(0);

    useEffect(() => {
        const controller = new AbortController();

        fetchStats(controller.signal)
            .then((data) => {
                setStats(data);
                setStatus("ready");
            })
            .catch(() => {
                if (!controller.signal.aborted) setStatus("error");
            });

        return () => controller.abort();
    }, [attempt]);

    function retry () {
        setStatus("loading");
        setAttempt((n) => n + 1);
    }

    return {
        stats,
        status,
        retry
    };
}
