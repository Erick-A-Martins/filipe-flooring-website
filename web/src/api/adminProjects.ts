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

export async function uploadProjectMedia(
    token: string,
    projectId: string,
    file: File,
) {
    const base = `/projects/${encodeURIComponent(projectId)}/media`;

    const { mediaId, url, fields } = await adminRequest<{
        mediaId: string;
        url: string;
        fields: Record<string, string>;
    }>(`${base}/upload-url`, token, {
        method: "POST",
        body: JSON.stringify({ contentType: file.type, size: file.size }),
    });

    const formData = new FormData();
    Object.entries(fields).forEach(([key, value]) => formData.append(key, value));
    formData.append("file", file);

    const response = await fetch(url, { method: "POST", body: formData });
    if (!response.ok) throw new Error(`Upload failed (${response.status})`);

    return adminRequest(`${base}/confirm`, token, {
        method: "POST",
        body: JSON.stringify({ mediaId, contentType: file.type }),
    });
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
