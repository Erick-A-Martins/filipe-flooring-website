export type ProjectMedia = {
    mediaId: string;
    type: "image" | "video";
    objectKey: string;
    contentType: string;
    position: number;
    url: string;
};

export type Project = {
    projectId: string;
    title: string;
    status: "draft" | "published";
    createdAt: string;
    updatedAt: string;
    media: ProjectMedia[];
};

export type AdminProjectsResponse = {
    items: Project[];
};
