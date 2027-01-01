
import { LuImages, LuVideo } from "react-icons/lu";
import type { PublicProject } from "@/types/project.ts";

type ProjectCardProps = {
    project: PublicProject,
    index: number,
    onSelect: (project: PublicProject) => void,
};

export function ProjectCard({ project, index, onSelect }: ProjectCardProps) {
    const cover = project.media.find((item) => item.type === "image");
    const photoCount = project.media.filter((item) => item.type === "image").length;
    const videoCount = project.media.filter((item) => item.type === "video").length;

    return (
        <button
            type="button"
            onClick={() => onSelect(project)}
            aria-haspopup="dialog"
            aria-label={`Open project ${project.title}`}
            className="cursor-pointer group relative block aspect-[4/5] w-full overflow-hidden rounded-2xl
                       transition-shadow duration-300 hover:shadow-xl sm:aspect-[15/14]"
        >
            {cover ? (
                <img
                    src={cover.url}
                    alt=""
                    loading={index < 6 ? "eager" : "lazy"}
                    decoding="async"
                    className="size-full object-cover transition-transform duration-500 ease-out
                           group-hover:scale-105 motion-reduce:transition-none"
                />
            ) : (
                <div className="grid size-full place-items-center bg-brand-100 text-brand-800 dark:bg-brand-800 dark:text-brand-100">
                    <span>{project.title}</span>
                </div>
            )}

            {(photoCount > 0 || videoCount > 0) && (
                <span className="absolute top-2.5 right-2.5 inline-flex items-center gap-2 rounded-full
                    bg-black/55 px-2.5 py-1 text-xs font-medium text-white backdrop-blur-sm"
                >
                    {photoCount > 0 && (
                        <span className="inline-flex items-center gap-1">
                            <LuImages className="size-3.5" aria-hidden="true" />
                            {photoCount}
                        </span>
                    )}

                    {videoCount > 0 && (
                        <span className="inline-flex items-center gap-1">
                            <LuVideo className="size-3.5" aria-hidden="true" />
                            {videoCount}
                        </span>
                    )}
                </span>
            )}
        </button>
    );
}
