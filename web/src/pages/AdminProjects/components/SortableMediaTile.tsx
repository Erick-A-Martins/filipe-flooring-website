import type { ProjectMedia } from "@/types/project.ts";
import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { LuGripVertical, LuTrash } from "react-icons/lu";

type SortableMediaTileProps = {
    media: ProjectMedia;
    onDelete: (mediaId: string) => void;
    isCover: boolean;
};

export function SortableMediaTile({ media, onDelete, isCover }: SortableMediaTileProps) {
    const {
        attributes,
        listeners,
        setNodeRef,
        transform,
        transition,
        isDragging,
    } = useSortable({ id: media.mediaId });

    return (
        <div
            ref={setNodeRef}
            style={{
                transform: CSS.Transform.toString(transform),
                transition,
            }}
            className={`relative aspect-square w-full min-w-0 overflow-hidden rounded-xl bg-brand-100 dark:bg-brand-700 ${
                isDragging ? "z-10 opacity-70 shadow-xl" : ""
            }`}
        >
            {media.type === "image" ? (
                <img
                    src={media.url}
                    alt=""
                    className="absolute inset-0 size-full object-cover"
                    draggable={false}
                />
            ) : (
                <video
                    src={media.url}
                    controls
                    className="absolute inset-0 size-full object-cover"
                />
            )}

            {isCover && (
                <span className="absolute left-2 bottom-2 z-10 rounded-full bg-wood px-2 py-1 text-xs font-semibold text-brand-900">
                    Cover
                </span>
            )}

            <button
                type="button"
                aria-label={`Reorder media ${media.mediaId}`}
                className="absolute cursor-pointer left-2 top-2 grid size-9 touch-none place-items-center rounded-full bg-black/60 text-white
                    hover:bg-black/75 focus-visible:outline-white"
                {...attributes}
                {...listeners}
            >
                <LuGripVertical aria-hidden="true" className="size-5" />
            </button>

            <button
                type="button"
                aria-label="Delete media"
                onClick={() => {
                    if (window.confirm("Delete this media from the project?")) {
                        onDelete(media.mediaId);
                    }
                }}
                className="cursor-pointer absolute right-2 top-2 z-10 rounded-full bg-red-700 p-2 text-white hover:bg-red-800 transition-colors duration-300"
            >
                <LuTrash />
            </button>
        </div>
    );
}
