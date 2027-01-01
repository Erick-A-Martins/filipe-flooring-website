import { useAdminAuth } from "@/auth/useAdminAuth.ts";
import { useTranslation } from "react-i18next";
import { AdminHeader, AdminGate } from "@/components/admin";
import { useAdminProjects } from "@/pages/AdminProjects/hooks/useAdminProjects";
import { ProjectStats } from "@/pages/AdminProjects/components/ProjectStats.tsx";
import { ProjectCard } from "@/pages/AdminProjects/components/ProjectCard.tsx";
import { useState } from "react";
import type { Project } from "@/types/project.ts";
import { ProjectEditor } from "@/pages/AdminProjects/components/ProjectEditor.tsx";
import { Button } from "@/components/ui/button.tsx";
import { CreateProjectDialog } from "@/pages/AdminProjects/components/CreateProjectDialog.tsx";

function ProjectsPanel({
    token,
    email,
    onSignOut,
}: {
    token: string;
    email: string;
    onSignOut: () => void;
}) {
    const {
        projects,
        status,
        retry,
        addProjectMedia,
        saveProjectChanges,
        removeProjectMedia,
        removeProject,
        createProject,
        moveProject,
        isReordering,
        reorderFailed,
    } = useAdminProjects(token, onSignOut);
    const [editingProject, setEditingProject] = useState<Project | null>(null);
    const [createOpen, setCreateOpen] = useState(false);
    const [creating, setCreating] = useState(false);

    async function handleCreateProject(title: string) {
        setCreating(true);

        try {
            const project = await createProject(title);
            setCreateOpen(false);
            setEditingProject(project);
        } finally {
            setCreating(false);
        }
    }

    return (
        <div className="min-h-svh bg-paper dark:bg-brand-900">
            <AdminHeader
                email={email}
                activeSection="projects"
                onSignOut={onSignOut}
            />

            <main className="mx-auto w-full max-w-[1200px] px-4 py-6 sm:px-8 xl:px-10">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <div>
                        <h2 className="text-2xl font-bold text-brand-900 dark:text-white">
                            Projects
                        </h2>
                        <p className="text-sm text-brand-700 dark:text-brand-100/70">
                            Manage the work shown in your gallery. Use the arrows to change the order.
                        </p>
                    </div>

                    <Button
                        type="button"
                        onClick={() => setCreateOpen(true)}
                        className="w-full rounded-full sm:w-auto"
                    >
                        + New project
                    </Button>
                </div>

                <CreateProjectDialog
                    open={createOpen}
                    creating={creating}
                    onOpenChange={setCreateOpen}
                    onCreate={handleCreateProject}
                />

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
                    <div className="flex flex-col gap-6 mt-6">
                        <ProjectStats projects={projects} />
                        {reorderFailed && (
                            <p role="alert" className="text-sm text-destructive">
                                Couldn't save the new order. Please try again.
                            </p>
                        )}
                        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
                            {projects.map((project, index) => (
                                <ProjectCard
                                    key={project.projectId}
                                    project={project}
                                    index={index}
                                    total={projects.length}
                                    disabled={isReordering}
                                    onMove={moveProject}
                                    onEdit={setEditingProject}
                                />
                            ))}
                        </div>
                        <ProjectEditor
                            project={editingProject}
                            onClose={() => setEditingProject(null)}
                            onSave={(changes) => {
                                if (!editingProject) return Promise.resolve(null);

                                return saveProjectChanges(editingProject.projectId, changes);
                            }}
                            onAddMedia={addProjectMedia}
                            onProjectUpdated={setEditingProject}
                            onDeleteMedia={removeProjectMedia}
                            onDeleteProject={removeProject}
                        />
                    </div>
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
