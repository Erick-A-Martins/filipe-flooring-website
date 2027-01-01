import type {
    AdminReviewsPage,
    AdminStats,
    BulkResult,
    ModerationAction,
    ModerationStatus
} from "@/types/moderation.ts";

const API_URL = import.meta.env.VITE_API_URL;

export class HttpError extends Error {
    status: number;
    constructor(status: number, message: string) {
        super(message);
        this.status = status;
    }
}

export async function adminRequest<T>(path: string, token: string, init: RequestInit = {}): Promise<T> {
    const isFormData = init.body instanceof FormData;
    const res = await fetch(`${API_URL}/admin${path}`, {
        ...init,
        headers: {
            Authorization: `Bearer ${token}`,
            ...(init.body && !isFormData
                ? { "Content-Type": "application/json" }
                : {}),
        },
    });
    if (!res.ok) throw new HttpError(res.status, `Request failed (${res.status})`);

    return res.status === 204 ? (undefined as T) : ((await res.json()) as T);
}

export const fetchAdminStats = (token: string, signal?: AbortSignal) =>
    adminRequest<AdminStats>("/stats", token, signal ? { signal } : {});

export function fetchAdminReviews(
    token: string,
    params: { status: ModerationStatus; cursor?: string | null },
    signal?: AbortSignal,
) {
    const query = new URLSearchParams({ status: params.status });
    if (params.cursor) query.set("cursor", params.cursor);

    return adminRequest<AdminReviewsPage>(`/reviews?${query}`, token, signal ? { signal } : {});
}

export const moderateOne = (token: string, id: string, action: ModerationAction) =>
    adminRequest<void>(`/reviews/${encodeURIComponent(id)}`, token, {
        method: "PATCH",
        body: JSON.stringify({ action }),
    });

export const moderateBulk = (token: string, action: "approve" | "reject", ids: string[]) =>
    adminRequest<{ results: BulkResult[] }>("/reviews/bulk", token, {
        method: "POST",
        body: JSON.stringify({ action, ids }),
    });
