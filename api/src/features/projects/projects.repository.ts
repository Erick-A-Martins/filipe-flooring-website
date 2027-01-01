import { db } from "../../db/client";
import {
    DeleteCommand,
    GetCommand,
    PutCommand,
    ScanCommand,
    TransactWriteCommand,
    UpdateCommand
} from "@aws-sdk/lib-dynamodb";
import type { Project, ProjectChanges, ProjectMedia } from "./projects.types";

const PROJECTS_TABLE = process.env.PROJECTS_TABLE ?? "Projects";

export async function insertProject(project: Project) {
    await db.send(
        new PutCommand({
            TableName: PROJECTS_TABLE,
            Item: project,
            ConditionExpression: "attribute_not_exists(projectId)",
        }),
    );
}

export async function getProjects(): Promise<Project[]> {
    const result = await db.send(
        new ScanCommand({
            TableName: PROJECTS_TABLE,
        }),
    );

    return (result.Items ?? []) as Project[];
}

export async function appendProjectMedia(
    projectId: string,
    media: Omit<ProjectMedia, "position">,
) {
    const project = await getProjectById(projectId);
    if (!project) return null;

    const item: ProjectMedia = {
        ...media,
        position: project.media.length,
    };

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

export async function getProjectById(projectId: string): Promise<Project | null> {
    const result = await db.send(
        new GetCommand({
            TableName: PROJECTS_TABLE,
            Key: { projectId },
        }),
    );

    return (result.Item as Project) ?? null;
}

export async function removeProjectMedia(projectId: string, mediaId: string) {
    const project = await getProjectById(projectId);
    if (!project) return null;

    const media = project.media.find((item) => item.mediaId === mediaId);
    if (!media) return null;

    const updateMedia = project.media
        .filter((item) => item.mediaId !== mediaId)
        .map((item, position) => ({
            ...item,
            position,
        }));

    await db.send(
        new UpdateCommand({
            TableName: PROJECTS_TABLE,
            Key: { projectId },
            UpdateExpression: "SET media = :media, updatedAt = :now",
            ConditionExpression: "attribute_exists(projectId)",
            ExpressionAttributeValues: {
                ":media": updateMedia,
                ":now": new Date().toISOString(),
            },
        }),
    );

    return media;
}

export async function updateProjectMediaOrder(projectId: string, media: ProjectMedia[]) {
    await db.send(
        new UpdateCommand({
            TableName: PROJECTS_TABLE,
            Key: { projectId },
            UpdateExpression: "SET media = :media, updatedAt = :now",
            ConditionExpression: "attribute_exists(projectId)",
            ExpressionAttributeValues: {
                ":media": media,
                ":now": new Date().toISOString(),
            },
        }),
    );
}

export async function deleteProject(projectId: string) {
    await db.send(
        new DeleteCommand({
            TableName: PROJECTS_TABLE,
            Key: { projectId },
            ConditionExpression: "attribute_exists(projectId)",
        }),
    );
}

export async function updateProject(
    projectId: string,
    changes: ProjectChanges,
) {
    const sets: string[] = ["updatedAt = :updatedAt"];
    const values: Record<string, unknown> = {
        ":updatedAt": new Date().toISOString(),
    };

    if (changes.title !== undefined) {
        sets.push("title = :title");
        values[":title"] = changes.title;
    }

    if (changes.status !== undefined) {
        sets.push("#status = :status");
        values[":status"] = changes.status;
    }

    const result = await db.send(
        new UpdateCommand({
            TableName: PROJECTS_TABLE,
            Key: { projectId },
            UpdateExpression: `SET ${sets.join(", ")}`,
            ConditionExpression: "attribute_exists(projectId)",
            ExpressionAttributeNames:
                changes.status !== undefined ? { "#status": "status" } : undefined,
            ExpressionAttributeValues: values,
            ReturnValues: "ALL_NEW",
        }),
    );

    return result.Attributes as Project;
}

export async function getPublishedProjects(): Promise<Project[]> {
    const result = await db.send(
        new ScanCommand({
            TableName: PROJECTS_TABLE,
            FilterExpression: "#status = :published",
            ExpressionAttributeNames: {
                "#status": "status",
            },
            ExpressionAttributeValues: {
                ":published": "published"
            },
        }),
    );

    return (result.Items ?? []) as Project[];
}

export async function updateProjectsOrder(projectIds: string[]) {
    await db.send(
        new TransactWriteCommand({
            TransactItems: projectIds.map((projectId, position) => ({
                Update: {
                    TableName: PROJECTS_TABLE,
                    Key: { projectId },
                    UpdateExpression: "SET #position = :position",
                    ConditionExpression: "attribute_exists(projectId)",
                    ExpressionAttributeNames: { "#position": "position" },
                    ExpressionAttributeValues: { ":position": position },
                },
            })),
        }),
    );
}
