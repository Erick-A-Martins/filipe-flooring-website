import { useCallback, useEffect, useState } from "react";
import type { AdminStats } from "@/types/moderation.ts";
import { fetchAdminStats, HttpError } from "@/api/admin.ts";

export function useAdminStats(token: string, onUnauthorized: () => void) {
    const [stats, setStats] = useState<AdminStats | null>(null);
    const [status, setStatus] = useState<"loading" | "ready" | "error">("loading");
    const [version, setVersion] = useState(0);

    useEffect(() => {
        const controller = new AbortController();

        fetchAdminStats(token, controller.signal)
            .then((data) => {
                setStats(data);
                setStatus("ready");
            })
            .catch((err) => {
                if (controller.signal.aborted) return;
                if (err instanceof HttpError && err.status === 401) return onUnauthorized();
                setStatus((s) => (s === "ready" ? "ready" : "error"));
            })

        return () => controller.abort();
    }, [token, version, onUnauthorized]);

    const refresh = useCallback(() => setVersion((v) => v + 1), []);
    return { stats, status, refresh }
}
