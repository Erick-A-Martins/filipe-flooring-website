import { useEffect, useState } from "react";
import type { Project } from "@/types/project.ts";
import {
    createAdminProject,
    deleteAdminProject,
    deleteAdminProjectMedia,
    fetchAdminProjects,
    reorderAdminProjectMedia, reorderAdminProjects,
    updateAdminProject,
    uploadProjectMedia
} from "@/api/adminProjects.ts";
import { HttpError } from "@/api/admin.ts";

type LoadStatus = "loading" | "ready" | "error";

export function useAdminProjects(
    token: string,
    onUnauthorized: () => void,
) {
    const [projects, setProjects] = useState<Project[]>([]);
    const [status, setStatus] = useState<LoadStatus>("loading");
    const [attempt, setAttempt] = useState(0);
    const [isReordering, setIsReordering] = useState(false);
    const [reorderFailed, setReorderFailed] = useState(false);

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

    async function addProjectMedia(projectId: string, file: File) {
        await uploadProjectMedia(token, projectId, file);

        const response = await fetchAdminProjects(token);
        setProjects(response.items);

        return response.items.find(
            (project) => project.projectId === projectId,
        ) ?? null;
    }

    async function saveProjectChanges(
        projectId: string,
        changes: {
            title: string;
            mediaIds: string[];
            status: "draft" | "published";
        },
    ) {
        await updateAdminProject(token, projectId, {
            title: changes.title.trim(),
            status: changes.status,
        });

        if (changes.mediaIds.length > 0) {
            await reorderAdminProjectMedia(token, projectId, changes.mediaIds);
        }

        const response = await fetchAdminProjects(token);
        setProjects(response.items);

        return (
            response.items.find((project) => project.projectId === projectId) ?? null
        );
    }

    async function removeProjectMedia(projectId: string, mediaId: string) {
        await deleteAdminProjectMedia(token, projectId, mediaId);

        const response = await fetchAdminProjects(token);
        setProjects(response.items);

        return (
            response.items.find((project) => project.projectId === projectId) ?? null
        );
    }

    async function removeProject(projectId: string) {
        await deleteAdminProject(token, projectId);

        setProjects((current) =>
            current.filter((project) => project.projectId !== projectId),
        );
    }

    async function createProject(title: string) {
        const project = await createAdminProject(token, title);

        setProjects((current) => [project, ...current]);

        return project;
    }

    async function moveProject(projectId: string, direction: -1 | 1) {
        const from = projects.findIndex((project) => project.projectId === projectId);
        const to = from + direction;

        if (isReordering || from < 0 || to < 0 || to >= projects.length) return;

        const previous = projects;
        const next = [...projects];
        [next[from], next[to]] = [next[to]!, next[from]!];

        setProjects(next);
        setIsReordering(true);
        setReorderFailed(false);

        try {
            await reorderAdminProjects(token, next.map((project) => project.projectId));
        } catch (error) {
            setProjects(previous);

            if (error instanceof HttpError && error.status === 401) {
                onUnauthorized();
                return;
            }

            setReorderFailed(true);
        } finally {
            setIsReordering(false);
        }
    }

    return {
        projects,
        status,
        retry,
        addProjectMedia,
        saveProjectChanges,
        removeProjectMedia,
        removeProject,
        createProject,
        moveProject,
        isReordering,
        reorderFailed,
    };
}
