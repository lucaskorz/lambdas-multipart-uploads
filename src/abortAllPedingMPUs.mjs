import {
  AbortMultipartUploadCommand,
  ListMultipartUploadsCommand,
  S3Client,
} from "@aws-sdk/client-s3";

const s3Client = new S3Client();

export async function handler() {
  const bucket = "korzteste";
  const listCommand = new ListMultipartUploadsCommand({
    Bucket: bucket,
  });

  const { Uploads } = await s3Client.send(listCommand);

  await Promise.all(
    Uploads.map(({ Key, UploadId }) => {
      const abortCommand = new AbortMultipartUploadCommand({
        Bucket: bucket,
        Key,
        UploadId,
      });

      return s3Client.send(abortCommand);
    })
  );

  return {
    statusCode: 204,
  };
}
