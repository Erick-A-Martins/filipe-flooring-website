import type { AuthStatus } from "@/types/moderation.ts";
import type { ReactNode } from "react";
import { AccessDenied, AdminSignIn, AuthLoading } from "@/pages/AdminReviews/components/AdminSignIn.tsx";

type AdminGateProps = {
    status: AuthStatus;
    email: string;
    onSignIn?: () => void;
    onSignOut?: () => void;
    children: ReactNode;
};

export function AdminGate({ status, email, onSignIn, onSignOut, children }: AdminGateProps) {
    if (status === "loading") return <AuthLoading />;
    if (status === "signedOut") return <AdminSignIn onSignIn={onSignIn} />;
    if (status === "forbidden") return <AccessDenied email={email} onSignOut={onSignOut} />;

    return (
        <>{children}</>
    );
}
