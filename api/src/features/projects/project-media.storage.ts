import { MEDIA_BUCKET, s3 } from "../../storage/s3";
import { DeleteObjectCommand, PutObjectCommand } from "@aws-sdk/client-s3";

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
