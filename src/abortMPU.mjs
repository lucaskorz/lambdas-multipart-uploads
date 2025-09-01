import { AbortMultipartUploadCommand, S3Client } from "@aws-sdk/client-s3";

const s3Client = new S3Client();

export async function handler(event) {
  const { fileKey, uploadId } = JSON.parse(event.body);

  const command = new AbortMultipartUploadCommand({
    Bucket: "korzteste",
    Key: fileKey,
    UploadId: uploadId,
  });

  await s3Client.send(command);

  return {
    statusCode: 204,
  };
}
