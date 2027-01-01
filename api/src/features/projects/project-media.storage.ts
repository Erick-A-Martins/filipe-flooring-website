import { MEDIA_BUCKET, s3 } from "../../storage/s3";
import { DeleteObjectCommand, GetObjectCommand, HeadObjectCommand, PutObjectCommand } from "@aws-sdk/client-s3";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";
import { createPresignedPost } from "@aws-sdk/s3-presigned-post";

export async function putMedia(
    key: string,
    body: Uint8Array,
    contentType: string,
) {
    await s3.send(
        new PutObjectCommand({
            Bucket: MEDIA_BUCKET,
            Key: key,
            Body: body,
            ContentType: contentType,
        }),
    );
}

export async function deleteMedia(key: string) {
    await s3.send(
        new DeleteObjectCommand({
            Bucket: MEDIA_BUCKET,
            Key: key,
        }),
    );
}

export function getMediaUrl(key: string, expiresIn = 300) {
    return getSignedUrl(
        s3,
        new GetObjectCommand({
            Bucket: MEDIA_BUCKET,
            Key: key,
        }),
        { expiresIn },
    );
}

export function createUploadPost(key: string, contentType: string, maxBytes: number) {
    return createPresignedPost(s3, {
        Bucket: MEDIA_BUCKET,
        Key: key,
        Fields: { "Content-Type": contentType },
        Conditions: [["content-length-range", 1, maxBytes]],
        Expires: 900,
    });
}

export async function mediaExists(key: string) {
    try {
        await s3.send(new HeadObjectCommand({ Bucket: MEDIA_BUCKET, Key: key }));
        return true;
    } catch (error) {
        if (error instanceof Error && error.name === "NotFound") return false;
        throw error;
    }
}
