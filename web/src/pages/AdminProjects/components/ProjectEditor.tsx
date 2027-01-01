import type { Project, ProjectMedia } from "@/types/project.ts";
import { useMediaQuery } from "react-responsive";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button.tsx";
import { Sheet, SheetContent, SheetDescription, SheetTitle } from "@/components/ui/sheet.tsx";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogTitle } from "@/components/ui/dialog.tsx";
import { LuTrash, LuTrash2, LuUpload, LuX } from "react-icons/lu";
import { type ChangeEvent, useState } from "react";
import {
    closestCenter,
    DndContext,
    type DragEndEvent,
    KeyboardSensor,
    PointerSensor,
    useSensor,
    useSensors
} from "@dnd-kit/core";
import { arrayMove, rectSortingStrategy, SortableContext, sortableKeyboardCoordinates } from "@dnd-kit/sortable";
import { SortableMediaTile } from "@/pages/AdminProjects/components/SortableMediaTile.tsx";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select.tsx";
import { ACCEPTED_MEDIA, validateMediaFile } from "@/lib/projectMedia.ts";
import { MediaUploadHelp } from "@/pages/AdminProjects/components/media-help/MediaUploadHelp.tsx";

type AddProjectMedia = (
    projectId: string,
    file: File,
) => Promise<Project | null>;

type ProjectEditorProps = {
    project: Project | null;
    onClose: () => void;
    onSave: (changes: {
        title: string;
        mediaIds: string[];
        status: "draft" | "published";
    }) => Promise<Project | null>;
    onAddMedia: AddProjectMedia;
    onProjectUpdated: (project: Project) => void;
    onDeleteMedia: (projectId: string, mediaId: string) => Promise<Project | null>;
    onDeleteProject: (projectId: string) => Promise<void>;
};

type ProjectEditorFormProps = {
    project: Project;
    onClose: () => void;
    onSave: (changes: {
        title: string;
        mediaIds: string[];
        status: "draft" | "published";
    }) => Promise<Project | null>;
    onAddMedia: AddProjectMedia;
    onProjectUpdated: (project: Project) => void;
    onDeleteMedia: (projectId: string, mediaId: string) => Promise<Project | null>;
    onDeleteProject: (projectId: string) => Promise<void>;
};

function ProjectEditorForm({
                               project,
                               onClose,
                               onSave,
                               onAddMedia,
                               onProjectUpdated,
                               onDeleteMedia,
                               onDeleteProject,
}: ProjectEditorFormProps) {
    const [title, setTitle] = useState(project.title);
    const [media, setMedia] = useState(project.media);
    const [saving, setSaving] = useState(false);
    const [uploading, setUploading] = useState(false);
    const [confirmDelete, setConfirmDelete] = useState(false);
    const [deleting, setDeleting] = useState(false);
    const [projectStatus, setProjectStatus] = useState(project.status);
    const [uploadErrors, setUploadErrors] = useState<string[]>([]);
    const [mediaToDelete, setMediaToDelete] = useState<ProjectMedia | null>(null);
    const [deletingMedia, setDeletingMedia] = useState(false);

    const sensors = useSensors(
        useSensor(PointerSensor, {
            activationConstraint: { distance: 6 },
        }),
        useSensor(KeyboardSensor, {
            coordinateGetter: sortableKeyboardCoordinates,
        }),
    );

    function handleDragEnd(event: DragEndEvent) {
        const { active, over } = event;

        if (!over || active.id === over.id) return;

        setMedia((current) => {
            const oldIndex = current.findIndex(
                (item) => item.mediaId === active.id,
            );
            const newIndex = current.findIndex(
                (item) => item.mediaId === over.id,
            );

            if (oldIndex < 0 || newIndex < 0) return current;

            return arrayMove(current, oldIndex, newIndex).map((item, position) => ({
                ...item,
                position,
            }));
        });
    }

    async function handleSubmit(event: React.SubmitEvent<HTMLFormElement>) {
        event.preventDefault();

        if (!title.trim()) return;

        setSaving(true);

        try {
            const updatedProject = await onSave({
                title: title.trim(),
                mediaIds: media.map((item) => item.mediaId),
                status: projectStatus,
            });

            if (updatedProject) {
                onProjectUpdated(updatedProject);
            }

            onClose();
        } finally {
            setSaving(false);
        }
    }

    async function handleMediaSelection(
        event: ChangeEvent<HTMLInputElement>,
    ) {
        const input = event.currentTarget;
        const files = Array.from(input.files ?? []);

        if (files.length === 0) return;

        setUploading(true);
        setUploadErrors([]);

        try {
            for (const file of files) {
                const invalid = validateMediaFile(file);

                if (invalid) {
                    setUploadErrors((current) => [...current, invalid]);
                    continue;
                }

                try {
                    const updatedProject = await onAddMedia(project.projectId, file);

                    if (updatedProject) {
                        setMedia(updatedProject.media);
                        onProjectUpdated(updatedProject);
                    }
                } catch {
                    setUploadErrors((current) => [...current, `${file.name}: upload failed. Please try again.`]);
                }
            }
        } finally {
            setUploading(false);
            input.value = "";
        }
    }

    async function handleDeleteProject() {
        setDeleting(true);

        try {
            await onDeleteProject(project.projectId);
            setConfirmDelete(false);
            onClose();
        } finally {
            setDeleting(false);
        }
    }

    async function handleDeleteMedia() {
        if (!mediaToDelete) return;

        setDeletingMedia(true);

        try {
            const updatedProject = await onDeleteMedia(
                project.projectId,
                mediaToDelete.mediaId,
            );

            if (updatedProject) {
                setMedia(updatedProject.media);
                onProjectUpdated(updatedProject);
                setMediaToDelete(null);
            }
        } finally {
            setDeletingMedia(false);
        }
    }

    const photoCount = project.media.filter((media) => media.type === "image",).length;
    const videoCount = project.media.filter((media) => media.type === "video",).length;

    const coverMediaId = [...media]
        .filter((item) => item.type === "image")
        .sort((a, b) => a.position - b.position)[0]?.mediaId;

    return (
        <form onSubmit={handleSubmit} className="space-y-5">
            <div className="space-y-2">
                <Label htmlFor="project-status">Visibility</Label>

                <Select
                    value={projectStatus}
                    onValueChange={(value) => {
                        if (value === "draft" || value === "published") {
                            setProjectStatus(value);
                        }
                    }}
                >
                    <SelectTrigger
                        id="project-status"
                        className="h-11 w-full rounded-xl bg-white dark:bg-brand-900"
                    >
                        <SelectValue placeholder="Choose visibility">
                            {projectStatus === "draft"
                                ? "Draft — hidden from visitors"
                                : "Published — visible to visitors"
                            }
                        </SelectValue>
                    </SelectTrigger>

                    <SelectContent>
                        <SelectItem value="draft">
                            Draft — hidden from visitors
                        </SelectItem>

                        <SelectItem value="published">
                            Published — visible to visitors
                        </SelectItem>
                    </SelectContent>
                </Select>
            </div>

            <div className="space-y-2">
                <Label
                    htmlFor="project-title"
                    className="text-brand-900 dark:text-white"
                >
                    Project name
                </Label>

                <Input
                    id="project-title"
                    name="title"
                    defaultValue={project.title}
                    value={title}
                    onChange={(event) => setTitle(event.target.value)}
                    maxLength={100}
                    className="h-11 rounded-xl bg-white dark:bg-brand-900"
                />

                <p className="text-xs text-brand-700/70 dark:text-brand-400">
                    Only you can see this name. Visitors see the photos and videos.
                </p>
            </div>

            <section aria-labelledby="project-media-heading">
                <div className="flex items-center justify-between gap-3">
                    <h3
                        id="project-media-heading"
                        className="font-semibold text-brand-900 dark:text-white"
                    >
                        Photos and videos
                    </h3>

                    <MediaUploadHelp />
                </div>

                <p className="mt-1 text-sm text-brand-700 dark:text-brand-400">
                    {photoCount} photos, {videoCount} videos
                </p>

                <DndContext
                    sensors={sensors}
                    collisionDetection={closestCenter}
                    onDragEnd={handleDragEnd}
                >
                    <SortableContext
                        items={media.map((item) => item.mediaId)}
                        strategy={rectSortingStrategy}
                    >
                        <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-3">
                            {media.map((item) => (
                                <SortableMediaTile
                                    key={item.mediaId}
                                    media={item}
                                    onDelete={(mediaId) => {
                                        const selectedMedia = media.find((item) => item.mediaId === mediaId);

                                        if (selectedMedia) {
                                            setMediaToDelete(selectedMedia);
                                        }
                                    }}
                                    isCover={item.mediaId === coverMediaId}
                                />
                            ))}

                            <div className="relative aspect-square w-full min-w-0">
                                <Input
                                    id="project-media"
                                    type="file"
                                    accept={ACCEPTED_MEDIA}
                                    multiple
                                    disabled={uploading}
                                    className="sr-only"
                                    onChange={handleMediaSelection}
                                />

                                <Label
                                    htmlFor="project-media"
                                    className={`absolute inset-0 flex cursor-pointer flex-col items-center justify-center gap-2 rounded-2xl border-2 border-dashed px-3 text-center transition-colors ${
                                        uploading
                                            ? "cursor-wait border-brand-300 bg-brand-100/60 text-brand-800 opacity-60 dark:border-brand-600 dark:bg-brand-700/40 dark:text-brand-100"
                                            : "border-brand-300 bg-brand-100/60 text-brand-800 hover:border-brand-500 hover:bg-brand-100 dark:border-brand-600 dark:bg-brand-700/40 dark:text-brand-100 dark:hover:border-brand-400 dark:hover:bg-brand-700/70"
                                    }`}
                                >
                                    <span className="grid size-9 place-items-center rounded-full bg-brand-300/30 text-brand-700 dark:bg-brand-600/50 dark:text-brand-300">
                                        <LuUpload aria-hidden="true" className="size-4" />
                                    </span>

                                    <span className="text-xs font-semibold leading-tight">
                                        {uploading ? "Uploading..." : "Add photos or videos"}
                                    </span>
                                </Label>
                            </div>
                        </div>
                    </SortableContext>
                </DndContext>
            </section>

            {uploadErrors.length > 0 && (
                <ul role="alert" className="mt-3 space-y-1 text-sm text-destructive">
                    {uploadErrors.map((message, index) => (
                        <li key={index}>{message}</li>
                    ))}
                </ul>
            )}

            <div className="flex justify-between gap-3 pt-4">
                <Button
                    type="button"
                    variant="outline"
                    onClick={() => setConfirmDelete(true)}
                    className="text-red-700 dark:text-brand-100 hover:text-red-800 transition-colors duration-300 dark:bg-red-800"
                >
                    <LuTrash />
                    {deleting ? "Deleting..." : "Delete project"}
                </Button>

                <div className="flex gap-4">
                    <Button type="button" variant="outline" onClick={onClose}>
                        Close
                    </Button>

                    <Button type="submit" disabled={saving || uploading || !title.trim()}>
                        {saving ? "Saving..." : "Save changes"}
                    </Button>
                </div>
            </div>

            <Dialog
                open={mediaToDelete !== null}
                onOpenChange={(open) => {
                    if (!open && !deletingMedia) setMediaToDelete(null);
                }}
            >
                <DialogContent
                    showCloseButton={false}
                    className="max-w-md rounded-3xl bg-paper shadow shadow-xl dark:bg-brand-900"
                >
                    <div className="mx-auto grid size-12 place-items-center rounded-full bg-red-100 text-red-700
                                    dark:bg-red-950/50 dark:text-red-300">
                        <LuTrash2 aria-hidden="true" className="size-5" />
                    </div>

                    <div className="space-y-2 text-center">
                        <DialogTitle className="text-xl font-bold text-brand-900 dark:text-white">
                            Delete this {mediaToDelete?.type}?
                        </DialogTitle>

                        <DialogDescription>
                            This permanently removes this file from the project and gallery.
                            This can’t be undone.
                        </DialogDescription>
                    </div>

                    <DialogFooter className="flex-col-reverse gap-2 sm:flex-row sm:justify-center">
                        <Button
                            type="button"
                            variant="outline"
                            disabled={deletingMedia}
                            onClick={() => setMediaToDelete(null)}
                        >
                            Keep media
                        </Button>

                        <Button
                            type="button"
                            variant="destructive"
                            disabled={deletingMedia}
                            onClick={handleDeleteMedia}
                        >
                            {deletingMedia ? "Deleting..." : "Delete media"}
                        </Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>

            <Dialog
                open={confirmDelete}
                onOpenChange={(open) => {
                    if (!deleting) setConfirmDelete(open);
                }}
            >
                <DialogContent
                    showCloseButton={false}
                    className="max-w-md rounded-3xl bg-paper shadow shadow-xl dark:bg-brand-900"
                >
                    <div
                        className="mx-auto grid size-12 place-items-center rounded-full bg-red-100 text-red-700
                        dark:bg-red-950/50 dark:text-ted-300"
                    >
                        <LuTrash2 aria-hidden="true" className="size-5" />
                    </div>

                    <div className="space-y-2 text-center">
                        <DialogTitle className="text-xl font-bold text-brand-900 dark:text-white">
                            Delete “{project.title}”?
                        </DialogTitle>

                        <DialogDescription>
                            This permanently removes {photoCount} photos and {videoCount} videos
                            from this project and the gallery. This can’t be undone.
                        </DialogDescription>
                    </div>

                    <DialogFooter className="flex-col-reverse gap-2 sm:flex-row sm:justify-center">
                        <Button
                            type="button"
                            variant="outline"
                            disabled={deleting}
                            onClick={() => setConfirmDelete(false)}
                        >
                            Keep project
                        </Button>

                        <Button
                            type="button"
                            variant="destructive"
                            disabled={deleting}
                            onClick={handleDeleteProject}
                        >
                            {deleting ? "Deleting..." : "Delete project"}
                        </Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>
        </form>
    );
}

export function ProjectEditor({
                                  project,
                                  onClose,
                                  onSave,
                                  onAddMedia,
                                  onProjectUpdated,
                                  onDeleteMedia,
                                  onDeleteProject,
}: ProjectEditorProps) {
    const isMobile = useMediaQuery({ maxWidth: 767 });
    const open = project !== null;

    if (isMobile) {
        return (
            <Sheet
                open={open}
                onOpenChange={(nextOpen) => {
                    if (!nextOpen) onClose();
                }}
            >
                <SheetContent
                    side="bottom"
                    showCloseButton={false}
                    className="h-[94dvh] max-h-[94dvh] overflow-y-auto rounded-t-3xl bg-white p-5 [scrollbar-color:var(--color-brand-300)_transparent] [scrollbar-width:thin] [&::-webkit-scrollbar]:w-2 [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:bg-brand-300 [&::-webkit-scrollbar-track]:bg-transparent dark:bg-brand-800 dark:[scrollbar-color:var(--color-brand-600)_transparent] dark:[&::-webkit-scrollbar-thumb]:bg-brand-600"
                >
                    {project && (
                        <>
                            <div className="mb-5 flex items-center justify-between gap-4">
                                <div>
                                    <SheetTitle className="text-xl font-bold text-brand-900 dark:text-white">
                                        Edit project
                                    </SheetTitle>
                                    <SheetDescription className="mt-1">
                                        Update the project name and media.
                                    </SheetDescription>
                                </div>

                                <Button
                                    type="button"
                                    variant="ghost"
                                    size="icon"
                                    aria-label="Close editor"
                                    onClick={onClose}
                                >
                                    <LuX />
                                </Button>
                            </div>

                            <ProjectEditorForm
                                key={project.projectId}
                                project={project}
                                onClose={onClose}
                                onSave={onSave}
                                onAddMedia={onAddMedia}
                                onProjectUpdated={onProjectUpdated}
                                onDeleteMedia={onDeleteMedia}
                                onDeleteProject={onDeleteProject}
                            />
                        </>
                    )}
                </SheetContent>
            </Sheet>
        );
    }

    return (
        <Dialog
            open={open}
            onOpenChange={(nextOpen) => {
                if (!nextOpen) onClose();
            }}
        >
            <DialogContent
                showCloseButton={false}
                className="min-w-0 max-h-[90dvh] w-[calc(100vw-2rem)] max-w-3xl overflow-x-hidden overflow-y-auto rounded-sm bg-white p-6 [scrollbar-color:var(--color-brand-300)_transparent] [scrollbar-width:thin] [&::-webkit-scrollbar]:w-2 [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:bg-brand-300 [&::-webkit-scrollbar-track]:bg-transparent dark:bg-brand-800 dark:[scrollbar-color:var(--color-brand-600)_transparent] dark:[&::-webkit-scrollbar-thumb]:bg-brand-600 sm:max-w-3xl"
            >
                {project && (
                    <>
                        <div className="flex items-center justify-between gap-4">
                            <div>
                                <DialogTitle className="text-xl font-bold text-brand-900 dark:text-white">
                                    Edit project
                                </DialogTitle>

                                <DialogDescription className="mt-1">
                                    Update the project name and media.
                                </DialogDescription>
                            </div>

                            <Button
                                variant="ghost"
                                size="icon"
                                aria-label="Close editor"
                                onClick={onClose}
                            >
                                <LuX />
                            </Button>
                        </div>

                        <ProjectEditorForm
                            key={project.projectId}
                            project={project}
                            onClose={onClose}
                            onSave={onSave}
                            onAddMedia={onAddMedia}
                            onProjectUpdated={onProjectUpdated}
                            onDeleteMedia={onDeleteMedia}
                            onDeleteProject={onDeleteProject}
                        />
                    </>
                )}
            </DialogContent>
        </Dialog>
    );
}
