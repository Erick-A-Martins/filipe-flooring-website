import { useCallback, useEffect, useState } from "react"
import { fetchAuthSession, signInWithRedirect, signOut as amplifySignOut } from "aws-amplify/auth"
import { Hub } from "aws-amplify/utils"
import "./amplify"
import type { AdminAuth } from "./types"

type Session = Pick<AdminAuth, "status" | "email" | "token">;

const loading: Session = { status: "loading", email: "", token: null };
const signedOut: Session = { status: "signedOut", email: "", token: null };

function readGroups(value: unknown): string[] {
    return Array.isArray(value) ? value.map(String) : [];
}

export function useCognitoAuth(): AdminAuth {
    const [session, setSession] = useState<Session>(loading);

    const load = useCallback(async () => {
        try {
            const { tokens } = await fetchAuthSession();
            if (!tokens?.accessToken) {
                setSession(signedOut);
                return;
            }

            const groups = readGroups(tokens.accessToken.payload["cognito:groups"])
            const isAdmin = groups.includes("admins")

            setSession({
                status: isAdmin ? "signedIn" : "forbidden",
                email: String(tokens.idToken?.payload.email ?? ""),
                token: isAdmin ? tokens.accessToken.toString() : null,
            });
        } catch {
            setSession(signedOut);
        }
    }, [])

    useEffect(() => {
        void load();

        const stopListening = Hub.listen("auth", ({ payload }) => {
            if (["signedIn", "signedOut", "tokenRefresh", "signInWithRedirect"].includes(payload.event)) {
                void load();
            }
        })

        const timer = setInterval(() => void load(), 10 * 60 * 1000);

        return () => {
            stopListening();
            clearInterval(timer);
        }
    }, [load])

    const signIn = useCallback(() => {
        void signInWithRedirect();
    }, []);

    const signOut = useCallback(() => {
        void amplifySignOut();
    }, []);

    return { ...session, signIn, signOut };
}
