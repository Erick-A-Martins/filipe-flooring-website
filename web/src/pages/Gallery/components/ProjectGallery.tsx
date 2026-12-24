import { type Project } from "@/data/projects";
import { useState } from "react";
import { ProjectCard } from "@/pages/Gallery/components/ProjectCard";
import { ProjectDialog } from "@/pages/Gallery/components/ProjectDialog";
import { useTranslation } from "react-i18next";

export function ProjectGallery({ projects }: { projects: Project[] }) {
    const { t } = useTranslation();
    const [selected, setSelected] = useState<Project | null>(null);
    const [open, setOpen] = useState(false);

    if (projects.length === 0) {
        return <p className="py-16 text-center text-muted-foreground">{t("gallery.empty")}</p>
    }

    return (
        <>
            <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 xl:gap-5">
                {projects.map((project, index) => (
                    <li key={project.id}>
                        <ProjectCard
                            project={project}
                            index={index}
                            onSelect={(p) => {
                                setSelected(p);
                                setOpen(true);
                            }}
                        />
                    </li>
                ))}
            </ul>

            <ProjectDialog project={selected} open={open} onOpenChange={setOpen} />
        </>
    );
}
