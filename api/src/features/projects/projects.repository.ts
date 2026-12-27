import { db } from "../../db/client";
import { GetCommand, PutCommand, ScanCommand, UpdateCommand } from "@aws-sdk/lib-dynamodb";
import type { Project, ProjectMedia } from "./projects.types";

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
