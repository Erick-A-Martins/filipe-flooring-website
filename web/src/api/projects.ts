import type { PublicProjectsResponse } from "@/types/project.ts";

const API_URL = import.meta.env.VITE_API_URL;

export async function fetchPublicProjects(signal?: AbortSignal): Promise<PublicProjectsResponse> {
    const response = await fetch(`${API_URL}/projects`, { signal });

    if (!response.ok) {
        throw new Error(`Could not load projects (${response.status})`);
    }

    return (await response.json()) as PublicProjectsResponse;
}
