import { randomUUID } from "node:crypto";
import { db } from "./client";
import { GetCommand, PutCommand, ScanCommand, UpdateCommand } from "@aws-sdk/lib-dynamodb";

const PROJECTS_TABLE = process.env.PROJECTS_TABLE ?? "Projects";

export type ProjectMedia = {
    mediaId: string;
    type: "image" | "video";
    objectKey: string;
    contentType: string;
    position: number;
};

type Project = {
    projectId: string;
    title: string;
    status: "draft" | "published";
    createdAt: string;
    updatedAt: string;
    media: ProjectMedia[];
};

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

    await db.send(
        new PutCommand({
            TableName: PROJECTS_TABLE,
            Item: project,
            ConditionExpression: "attribute_not_exists(projectId)",
        }),
    );

    return project;
}

export async function listProjects(): Promise<Project[]> {
    const result = await db.send(
        new ScanCommand({
            TableName: PROJECTS_TABLE,
        }),
    );

    return (result.Items ?? []) as Project[];
}

export async function addProjectMedia(projectId: string, media: Omit<ProjectMedia, "position">,) {
    const result = await db.send(
        new GetCommand({
            TableName: PROJECTS_TABLE,
            Key: { projectId },
        }),
    );

    if (!result.Item) return null;

    const position = (result.Item.media as ProjectMedia[] | undefined)?.length ?? 0;
    const item = { ...media, position };

    await db.send(
        new UpdateCommand({
            TableName: PROJECTS_TABLE,
            Key: { projectId },
            UpdateExpression: "SET media = list_append(if_not_exists(media, :empty), :newMedia), updatedAt = :now",
            ConditionExpression: "attribute_exists(projectId)",
            ExpressionAttributeValues: {
                ":empty": [],
                ":newMedia": [item],
                ":now": new Date().toISOString(),
            },
        }),
    );

    return item;
}
