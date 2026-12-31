export type ProjectMedia = {
    mediaId: string;
    type: "image" | "video";
    objectKey: string;
    contentType: string;
    position: number;
};

export type Project = {
    projectId: string;
    title: string;
    status: "draft" | "published";
    position?: number;
    createdAt: string;
    updatedAt: string;
    media: ProjectMedia[];
};

export type ProjectChanges = {
    title?: string | undefined;
    status?: "draft" | "published" | undefined;
};
