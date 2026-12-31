import { useState } from "react";
import { ProjectCard } from "@/pages/Gallery/components/ProjectCard";
import { ProjectDialog } from "@/pages/Gallery/components/ProjectDialog";
import { useTranslation } from "react-i18next";
import type { PublicProject } from "@/types/project.ts";

type ProjectGalleryProps = {
    projects: PublicProject[];
};

export function ProjectGallery({ projects }: ProjectGalleryProps) {
    const { t } = useTranslation();
    const [selectedProject, setSelectedProject] = useState<PublicProject | null>(null);

    function closeDialog(open: boolean) {
        if (!open) {
            setSelectedProject(null);
        }
    }

    if (projects.length === 0) {
        return (
            <p className="py-16 text-center text-muted-foreground">
                {t("gallery.empty")}
            </p>
        );
    }

    return (
        <>
            <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 xl:gap-5">
                {projects.map((project, index) => (
                    <li key={project.projectId}>
                        <ProjectCard
                            project={project}
                            index={index}
                            onSelect={setSelectedProject}
                        />
                    </li>
                ))}
            </ul>

            <ProjectDialog
                project={selectedProject}
                open={selectedProject !== null}
                onOpenChange={closeDialog}
            />
        </>
    );
}
