import { useEffect, useState } from "react";
import type { PublicProject } from "@/types/project.ts";
import { fetchPublicProjects } from "@/api/projects.ts";

type LoadStatus = "loading" | "ready" | "error";

export function usePublicProjects() {
    const [projects, setProjects] = useState<PublicProject[]>([]);
    const [status, setStatus] = useState<LoadStatus>("loading");
    const [attempt, setAttempt] = useState(0);

    useEffect(() => {
        const controller = new AbortController();

        setStatus("loading");

        fetchPublicProjects(controller.signal)
            .then((response) => {
                setProjects(response.items);
                setStatus("ready");
            })
            .catch(() => {
                if (!controller.signal.aborted) {
                    setStatus("error");
                }
            });

        return () => controller.abort();
    }, [attempt]);

    return {
        projects,
        status,
        retry: () => setAttempt((current) => current + 1),
    };
}
