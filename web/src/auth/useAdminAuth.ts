import { useCallback, useState } from "react";
import type { AuthStatus } from "@/types/moderation.ts";

const DEV_TOKEN = import.meta.env.VITE_DEV_ADMIN_TOKEN as string | undefined;

export function useAdminAuth() {
    const [signedIn, setSignedIn] = useState(() => sessionStorage.getItem("dev-admin") === "1");

    const signIn = useCallback(() => {
        sessionStorage.setItem("dev-admin", "1");
        setSignedIn(true);
    }, []);

    const signOut = useCallback(() => {
        sessionStorage.removeItem("dev-admin");
        setSignedIn(false);
    }, []);

    return {
        status: (signedIn ? "signedIn" : "signedOut") as AuthStatus,
        email: "dev-admin@localhost",
        token: signedIn ? (DEV_TOKEN ?? null) : null,
        signIn,
        signOut,
    }
}
