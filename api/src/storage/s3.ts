import { S3Client } from "@aws-sdk/client-s3";

const endpoint = process.env.S3_ENDPOINT;

export const s3 = new S3Client({
    region: process.env.AWS_REGION ?? "us-east-1",

    ...(endpoint && {
        endpoint,
        forcePathStyle: true,
        credentials: {
            accessKeyId: process.env.AWS_ACCESS_KEY_ID ?? "local",
            secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY ?? "local",
        },
    }),
});

export const MEDIA_BUCKET = process.env.MEDIA_BUCKET ?? "filipe-flooring-media-local";
