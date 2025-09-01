import { CompleteMultipartUploadCommand, S3Client } from "@aws-sdk/client-s3";

const s3Client = new S3Client();

export async function handler(event) {
  const { fileKey, uploadId, parts } = JSON.parse(event.body);

  const command = new CompleteMultipartUploadCommand({
    Bucket: "korzteste",
    Key: fileKey,
    UploadId: uploadId,
    MultipartUpload: {
      Parts: parts.map((part) => ({
        PartNumber: part.partNumber,
        ETag: part.entityTag,
      })),
    },
  });

  await s3Client.send(command);

  return {
    statusCode: 204,
  };
}
