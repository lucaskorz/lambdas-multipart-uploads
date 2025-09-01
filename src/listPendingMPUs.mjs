import { ListMultipartUploadsCommand, S3Client } from "@aws-sdk/client-s3";

const s3Client = new S3Client();

export async function handler() {
  const command = new ListMultipartUploadsCommand({
    Bucket: "korzteste",
  });

  const { Uploads } = await s3Client.send(command);

  return {
    statusCode: 200,
    body: JSON.stringify({ uploads: Uploads ?? [] }),
  };
}
