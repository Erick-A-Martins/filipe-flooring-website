import type { AuthStatus } from "@/types/moderation";

export type AdminAuth = {
    status: AuthStatus
    email: string
    token: string | null
    signIn: () => void
    signOut: () => void
}
