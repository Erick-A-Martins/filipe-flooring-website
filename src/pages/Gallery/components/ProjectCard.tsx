import type { Project } from "@/data/projects.ts";
import { LuImages } from "react-icons/lu";

type ProjectCardProps = {
    project: Project,
    index: number,
    onSelect: (project: Project) => void,
};

export function ProjectCard({ project, index, onSelect }: ProjectCardProps) {
    const count = project.images.length;

    return (
        <button
            type="button"
            onClick={() => onSelect(project)}
            aria-haspopup="dialog"
            aria-label={`Open project ${index + 1}${count > 1 ? `, ${count} photos` : ""}`}
            className="cursor-pointer group relative block aspect-[4/5] w-full overflow-hidden rounded-2xl
                       transition-shadow duration-300 hover:shadow-xl sm:aspect-[15/14]"
        >
            <img
                src={project.images[0]}
                alt=""
                loading={index < 6 ? "eager" : "lazy"}
                decoding="async"
                className="size-full object-cover transition-transform duration-500 ease-out
                           group-hover:scale-105 motion-reduce:transition-none"
            />

            {count > 1 && (
                <span className="absolute top-2.5 right-2.5 inline-flex items-center gap-1 rounded-full
                    bg-black/55 px-2 py-1 text-xs font-medium text-white backdrop-blur-sm"
                >
                    <LuImages className="size-3.5" aria-hidden="true" />
                    {count}
                </span>
            )}
        </button>
    );
}
