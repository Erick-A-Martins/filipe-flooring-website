import type { AdminProjectsResponse, Project } from "@/types/project";
import { adminRequest } from "@/api/admin";

export function fetchAdminProjects(
    token: string,
    signal?: AbortSignal,
): Promise<AdminProjectsResponse> {
    return adminRequest<AdminProjectsResponse>(
        "/projects",
        token,
        signal ? { signal } : {},
    );
}

export function updateAdminProject(
    token: string,
    projectId: string,
    changes: {
        title?: string;
        status?: "draft" | "published";
    },
): Promise<Project> {
    return adminRequest(`/projects/${encodeURIComponent(projectId)}`, token,
        {
            method: "PATCH",
            body: JSON.stringify(changes),
        },
    );
}

export function uploadProjectMedia(
    token: string,
    projectId: string,
    file: File,
) {
    const formData = new FormData();
    formData.append("file", file);

    return adminRequest(
        `/projects/${encodeURIComponent(projectId)}/media`,
        token,
        {
            method: "POST",
            body: formData,
        },
    );
}

export function reorderAdminProjectMedia(
    token: string,
    projectId: string,
    mediaIds: string[],
): Promise<void> {
    return adminRequest(
        `/projects/${encodeURIComponent(projectId)}/media/order`,
        token,
        {
            method: "PATCH",
            body: JSON.stringify({ mediaIds }),
        },
    );
}

export function deleteAdminProjectMedia(
    token: string,
    projectId: string,
    mediaId: string,
): Promise<void> {
    return adminRequest(
        `/projects/${encodeURIComponent(projectId)}/media/${encodeURIComponent(mediaId)}`,
        token,
        { method: "DELETE" },
    );
}

export function deleteAdminProject(
    token: string,
    projectId: string,
): Promise<void> {
    return adminRequest(
        `/projects/${encodeURIComponent(projectId)}`,
        token,
        { method: "DELETE" },
    );
}

export function createAdminProject(
    token: string,
    title: string,
): Promise<Project> {
    return adminRequest("/projects", token, {
        method: "POST",
        body: JSON.stringify({ title }),
    });
}

export function reorderAdminProjects(
    token: string,
    projectIds: string[],
): Promise<void> {
    return adminRequest("/projects/order", token, {
        method: "PATCH",
        body: JSON.stringify({ projectIds }),
    });
}
