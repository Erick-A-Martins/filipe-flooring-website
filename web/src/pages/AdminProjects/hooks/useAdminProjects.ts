import { useEffect, useState } from "react";
import type { Project } from "@/types/project.ts";
import { fetchAdminProjects } from "@/api/adminProjects.ts";
import { HttpError } from "@/api/admin.ts";

type LoadStatus = "loading" | "ready" | "error";

export function useAdminProjects(
    token: string,
    onUnauthorized: () => void,
) {
    const [projects, setProjects] = useState<Project[]>([]);
    const [status, setStatus] = useState<LoadStatus>("loading");
    const [attempt, setAttempt] = useState(0);

    useEffect(() => {
        const controller = new AbortController();

        setStatus("loading");

        fetchAdminProjects(token, controller.signal)
            .then((response) => {
                setProjects(response.items);
                setStatus("ready");
            })
            .catch((error: unknown) => {
                if (controller.signal.aborted) return;
                if (error instanceof HttpError && error.status === 401) {
                    onUnauthorized();
                    return;
                }

                setStatus("error");
            });

        return () => controller.abort();
    }, [token, attempt, onUnauthorized]);

    function retry() {
        setAttempt((current) => current + 1);
    }

    return { projects, status, retry };
}
