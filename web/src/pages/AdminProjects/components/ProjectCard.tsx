import type { Project } from "@/types/project.ts";
import { LuChevronDown, LuChevronLeft, LuChevronRight, LuChevronUp, LuImage, LuPencil, LuVideo } from "react-icons/lu";
import { Button } from "@/components/ui/button.tsx";

type ProjectCardProps = {
    project: Project;
    index: number;
    total: number;
    disabled: boolean;
    onMove: (projectId: string, direction: -1 | 1) => void;
    onEdit: (project: Project) => void;
};

export function ProjectCard({ project, index, total, disabled, onMove, onEdit }: ProjectCardProps) {
    const cover = project.media.find((media) => media.type === "image");
    const photoCount = project.media.filter(
        (media) => media.type === "image",
    ).length;
    const videoCount = project.media.filter(
        (media) => media.type === "video",
    ).length;

    return (
        <article className="overflow-hidden rounded-2xl border border-brand-200 bg-white shadow-sm dark:border-brand-700 dark:bg-brand-800">
            <div className="relative aspect-[4/3] bg-brand-100 dark:bg-brand-700">
                {cover ? (
                    <img
                        src={cover.url}
                        alt=""
                        className="size-full object-cover"
                        loading="lazy"
                    />
                ) : (
                    <div className="grid size-full place-items-center text-brand-700 dark:text-brand-400/70">
                        No photos
                    </div>
                )}

                <span
                    className={`absolute left-3 top-3 rounded-full px-3 py-1 text-xs font-semibold ${
                        project.status === "published"
                            ? "bg-green-100 text-green-900"
                            : "bg-slate-100 text-slate-800"
                    }`}
                >
                    {project.status === "published" ? "Published" : "Draft"}
                </span>

                <span className="absolute right-3 top-3 rounded-full bg-black/65 px-2.5 py-1 text-xs font-semibold text-white">
                    #{index + 1}
                </span>

                <div className="absolute bottom-3 left-3 flex gap-2 text-xs text-white">
                    <span className="flex items-center gap-1 rounded-full bg-black/65 px-2 py-1">
                        <LuImage aria-hidden="true" />
                        {photoCount}
                    </span>

                    <span className="flex items-center gap-1 rounded-full bg-black/65 px-2 py-1">
                        <LuVideo aria-hidden="true" />
                        {videoCount}
                    </span>
                </div>
            </div>

            <div className="flex items-center justify-between gap-3 p-4">
                <div className="min-w-0">
                    <h3 className="truncate font-semibold text-brand-900 dark:text-white">
                        {project.title}
                    </h3>

                    <div className="mt-2 flex gap-2">
                        <Button
                            type="button"
                            variant="outline"
                            size="icon-sm"
                            className="size-10 rounded-full sm:size-8"
                            aria-label={`Move ${project.title} earlier`}
                            disabled={disabled || index === 0}
                            onClick={() => onMove(project.projectId, -1)}
                        >
                            <LuChevronUp aria-hidden="true" className="sm:hidden" />
                            <LuChevronLeft aria-hidden="true" className="hidden sm:block" />
                        </Button>

                        <Button
                            type="button"
                            variant="outline"
                            size="icon-sm"
                            className="size-10 rounded-full sm:size-8"
                            aria-label={`Move ${project.title} later`}
                            disabled={disabled || index === total -1}
                            onClick={() => onMove(project.projectId, 1)}
                        >
                            <LuChevronDown aria-hidden="true" className="sm:hidden" />
                            <LuChevronRight aria-hidden="true" className="hidden sm:block" />
                        </Button>
                    </div>
                </div>

                <Button
                    variant="outline"
                    type="button"
                    onClick={() => onEdit(project)}
                    className="inline-flex shrink-0 items-center gap-2 rounded-full border border-brand-300 px-3 py-2
                        text-sm font-medium text-brand-900 hover:bg-brand-100 dark:border-brand-500 dark:text-white dark:hover:bg-brand-700"
                >
                    <LuPencil aria-hidden="true" />
                    Edit
                </Button>
            </div>
        </article>
    );
}
