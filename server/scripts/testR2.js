
import dotenv from "dotenv";
import { ListObjectsV2Command } from "@aws-sdk/client-s3";

import {
  getR2Client,
  getR2BucketName,
} from "../config/r2.js";

dotenv.config();

const testR2 = async () => {
  try {
    const client = getR2Client();
    const bucket = getR2BucketName();

    await client.send(
      new ListObjectsV2Command({
        Bucket: bucket,
        MaxKeys: 1,
      })
    );

    console.log("Cloudflare R2 connected successfully!");
    console.log(`Bucket: ${bucket}`);
  } catch (error) {
    console.error("R2 connection failed:");
    console.error(error.name, error.message);

    process.exitCode = 1;
  }
};

testR2();
