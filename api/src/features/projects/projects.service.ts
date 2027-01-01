import type { Project, ProjectChanges } from "./projects.types";
import { randomUUID } from "node:crypto";
import * as repository from "./projects.repository";
import * as mediaStorage from "./project-media.storage";

export class UnsupportedProjectMediaError extends Error {}
export class ProjectNotFoundError extends Error {}
export class InvalidProjectMediaOrderError extends Error {}
export class InvalidProjectOrderError extends Error {}

const typeByMime: Record<string, "image" | "video"> = {
    "image/webp": "image",
    "video/mp4": "video",
}

function sortProjects(projects: Project[]): Project[] {
    return [...projects].sort(
        (a, b) =>
            (a.position ?? -1) - (b.position ?? -1) ||
            b.createdAt.localeCompare(a.createdAt),
    );
}

// cria um projeto
export async function createProject(input: { title: string }): Promise<Project> {
    const now = new Date().toISOString();

    const project: Project = {
        projectId: randomUUID(),
        title: input.title.trim(),
        status: "draft",
        createdAt: now,
        updatedAt: now,
        media: [],
    };

    await repository.insertProject(project);

    return project;
}

// lista os projetos
export async function listProjects(): Promise<Project[]> {
    const projects = sortProjects(await repository.getProjects());

    return Promise.all(
        projects.map(async (project) => ({
            ...project,
            media: await Promise.all(
                project.media.map(async (media) => ({
                    ...media,
                    url: await mediaStorage.getMediaUrl(media.objectKey),
                })),
            ),
        })),
    );
}

// faz o upload da imagem ou video
export async function uploadMedia(projectId: string, file: File) {
    const mediaType = typeByMime[file.type];

    // TODO: VALIDAR TAMBEM TAMANHOS DA IMAGEM E VIDEO
    if (!mediaType) {
        throw new UnsupportedProjectMediaError("Only WebP images and MP4 videos are allowed");
    }

    const mediaId = randomUUID();
    const extension = mediaType === "image" ? "webp" : "mp4";
    const objectKey = `projects/${projectId}/${mediaId}.${extension}`;
    const body = new Uint8Array(await file.arrayBuffer());

    await mediaStorage.putMedia(objectKey, body, file.type);

    let media;

    try {

        media = await repository.appendProjectMedia(projectId, {
            mediaId,
            type: mediaType,
            objectKey,
            contentType: file.type,
        });

    } catch (error) {
        await mediaStorage.deleteMedia(objectKey).catch((cleanupError) => {
            console.error("Failed to clean up uploaded project media", cleanupError);
        });

        throw error;
    }

    if (!media) {
        await mediaStorage.deleteMedia(objectKey);
        throw new ProjectNotFoundError("Project not found");
    }

    return media;
}

export async function deleteMedia(projectId: string, mediaId: string) {
    const media = await repository.removeProjectMedia(projectId, mediaId);

    if (!media) {
        throw new ProjectNotFoundError("Project or media not found");
    }

    await mediaStorage.deleteMedia(media.objectKey);
}

export async function reorderMedia(projectId: string, mediaIds: string[]) {
    const project = await repository.getProjectById(projectId);

    if (!project) {
        throw new ProjectNotFoundError("Project not found");
    }

    const existingIds = project.media.map((media) => media.mediaId);

    const hasSameMedia =
        mediaIds.length === existingIds.length &&
        new Set(mediaIds).size === mediaIds.length &&
        mediaIds.every((id) => existingIds.includes(id));

    if (!hasSameMedia) {
        throw new InvalidProjectMediaOrderError("mediaIds must include every project media exactly once");
    }

    const reorderedMedia = mediaIds.map((mediaId, position) => {
        const media = project.media.find((item) => item.mediaId === mediaId)!;

        return { ...media, position };
    });

    await repository.updateProjectMediaOrder(projectId, reorderedMedia);
}

export async function deleteProject(projectId: string) {
    const project = await repository.getProjectById(projectId);

    if (!project) {
        throw new ProjectNotFoundError("Project not found");
    }

    for (const media of project.media) {
        await mediaStorage.deleteMedia(media.objectKey);
    }

    await repository.deleteProject(projectId);
}

export async function updateProject(
    projectId: string,
    changes: ProjectChanges,
) {
    const project = await repository.getProjectById(projectId);

    if (!project) {
        throw new ProjectNotFoundError("Project not found");
    }

    return repository.updateProject(projectId, changes);
}

// listagem apenas de projetos publicos
export async function listPublishedProjects() {
    const projects = sortProjects(await repository.getPublishedProjects());

    return Promise.all(
        projects.map(async (project) => ({
            projectId: project.projectId,
            title: project.title,
            media: await Promise.all(
                [...project.media]
                    .sort((a, b) => a.position - b.position)
                    .map(async (media) => ({
                        mediaId: media.mediaId,
                        type: media.type,
                        position: media.position,
                        url: await mediaStorage.getMediaUrl(media.objectKey, 3600),
                    })),
            ),
        })),
    );
}

export async function reorderProjects(projectIds: string[]) {
    const projects = await repository.getProjects();
    const existingIds = new Set(projects.map((project) => project.projectId));

    const hasSameProjects =
        projectIds.length === existingIds.size &&
        new Set(projectIds).size === projectIds.length &&
        projectIds.every((id) => existingIds.has(id));

    if (!hasSameProjects) {
        throw new InvalidProjectOrderError("projectIds must include every project exactly once");
    }

    await repository.updateProjectsOrder(projectIds);
}

const MB = 1024 * 1024;

const uploadRules = {
    "image/webp": { type: "image", extension: "webp", maxBytes: 5 * MB },
    "video/mp4": { type: "video", extension: "mp4", maxBytes: 100 * MB },
} as const;

type MediaContentType = keyof typeof uploadRules;

const mediaKey = (projectId: string, mediaId: string, contentType: MediaContentType) =>
    `projects/${projectId}/${mediaId}.${uploadRules[contentType].extension}`;

export async function  requestUpload(projectId: string, contentType: MediaContentType, size: number) {
    const { maxBytes } = uploadRules[contentType];

    if (size > maxBytes) {
        throw new UnsupportedProjectMediaError("File is too large");
    }

    if (!(await repository.getProjectById(projectId))) {
        throw new ProjectNotFoundError("Project not found");
    }

    const mediaId = randomUUID();
    const post = await mediaStorage.createUploadPost(
        mediaKey(projectId, mediaId, contentType), contentType, maxBytes,
    );

    return { mediaId, ...post };
}

export async function confirmUpload(projectId: string, mediaId: string, contentType: MediaContentType) {
    const project = await repository.getProjectById(projectId);
    if (!project) throw new ProjectNotFoundError("Project not found");

    const existing = project.media.find((item) => item.mediaId === mediaId);
    if (existing) return existing;

    const objectKey = mediaKey(projectId, mediaId, contentType);

    if (!(await mediaStorage.mediaExists(objectKey))) {
        throw new UnsupportedProjectMediaError("Upload file not found");
    }

    const media = await repository.appendProjectMedia(projectId, {
        mediaId,
        type: uploadRules[contentType].type,
        objectKey,
        contentType,
    });

    if (!media) throw new ProjectNotFoundError("Project not found");

    return media;
}
