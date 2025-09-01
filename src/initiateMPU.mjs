import {
  CreateMultipartUploadCommand,
  S3Client,
  UploadPartCommand,
} from "@aws-sdk/client-s3";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";
import { randomUUID } from "node:crypto";

const s3Client = new S3Client();

export async function handler(event) {
  const { fileName, totalChunks } = JSON.parse(event.body);

  const bucket = "korzteste";
  const key = `${randomUUID()}-${fileName}`;

  const createMPUCommand = new CreateMultipartUploadCommand({
    Bucket: bucket,
    Key: key,
  });

  const { UploadId } = await s3Client.send(createMPUCommand);

  if (!UploadId) {
    return {
      statusCode: 500,
      body: JSON.stringify({
        error: "Failed creating multipart upload",
      }),
    };
  }

  const signedURLPromises = [];

  for (let partNumber = 1; partNumber <= totalChunks; partNumber++) {
    const uploadPartCommand = new UploadPartCommand({
      Bucket: bucket,
      Key: key,
      UploadId,
      PartNumber: partNumber,
    });

    signedURLPromises.push(
      getSignedUrl(s3Client, uploadPartCommand, {
        expiresIn: 3600,
      })
    );
  }

  const urls = await Promise.all(signedURLPromises);

  return {
    statusCode: 201,
    body: JSON.stringify({
      key,
      uploadId: UploadId,
      parts: urls.map((url, index) => ({
        url,
        partNumber: index + 1,
      })),
    }),
  };
}
