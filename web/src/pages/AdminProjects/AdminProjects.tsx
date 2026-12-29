import { useAdminAuth } from "@/auth/useAdminAuth.ts";
import { useTranslation } from "react-i18next";
import { AdminHeader, AdminGate } from "@/components/admin";
import { useAdminProjects } from "@/pages/AdminProjects/hooks/useAdminProjects";

function ProjectsPanel({
    token,
    email,
    onSignOut,
}: {
    token: string;
    email: string;
    onSignOut: () => void;
}) {
    const { projects, status, retry } = useAdminProjects(token, onSignOut);

    return (
        <div className="min-h-svh bg-paper dark:bg-brand-900">
            <AdminHeader
                email={email}
                activeSection="projects"
                onSignOut={onSignOut}
            />

            <main className="mx-auto w-full max-w-[1200px] px-4 py-6 sm:px-8 xl:px-10">
                <h2 className="text-2xl font-bold text-brand-900 dark:text_white">
                    Projects
                </h2>

                {status === "loading" && <p>Loading projects...</p>}

                {status === "error" && (
                    <div role="alert">
                        <p>Couldn't load projects.</p>
                        <button type="button" onClick={retry}>
                            Try again
                        </button>
                    </div>
                )}

                {status === "ready" && (
                    <p>{projects.length} projects loaded.</p>
                )}
            </main>
        </div>
    );
}

export default function AdminProjects() {
    const auth = useAdminAuth();
    const { t } = useTranslation();

    return (
        <>
            <title>{t("admin.projectsTitle")}</title>
            <meta name="robots" content="noindex" />

            <AdminGate
                status={auth.status}
                email={auth.email}
                onSignIn={auth.signIn}
                onSignOut={auth.signOut}
            >
                {auth.token && (
                    <ProjectsPanel
                        token={auth.token}
                        email={auth.email}
                        onSignOut={auth.signOut}
                    />
                )}
            </AdminGate>
        </>
    );
}
