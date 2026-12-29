import type { Project } from "./projects.types";
import { randomUUID } from "node:crypto";
import * as repository from "./projects.repository";
import * as mediaStorage from "./project-media.storage";

export class UnsupportedProjectMediaError extends Error {}
export class ProjectNotFoundError extends Error {}

const typeByMime: Record<string, "image" | "video"> = {
    "image/webp": "image",
    "video/mp4": "video",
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
export function listProjects(): Promise<Project[]> {
    return repository.getProjects();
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
