import { useAdminAuth } from "@/auth/useAdminAuth.ts";
import { useTranslation } from "react-i18next";
import { AdminHeader, AdminGate } from "@/components/admin";
import { useAdminProjects } from "@/pages/AdminProjects/hooks/useAdminProjects";
import { ProjectStats } from "@/pages/AdminProjects/components/ProjectStats.tsx";
import { ProjectCard } from "@/pages/AdminProjects/components/ProjectCard.tsx";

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
                <p className="text-sm text-brand-700 dark:text-brand-100/70">
                    Manage the work shown in your gallery.
                </p>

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
                    <>
                        <ProjectStats projects={projects} />
                        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
                            {projects.map((project) => (
                                <ProjectCard
                                    key={project.projectId}
                                    project={project}
                                    onEdit={(selectedProject) => {
                                        console.log("Abrir editor mesmo:", selectedProject.projectId)
                                    }}
                                />
                            ))}
                        </div>
                    </>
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
