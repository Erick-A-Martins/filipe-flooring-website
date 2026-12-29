import type { AdminProjectsResponse } from "@/types/project";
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
