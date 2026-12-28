
import mongoose from "mongoose";

const fileSchema = new mongoose.Schema(
  {
    originalName: {
      type: String,
      required: true,
      trim: true,
    },

    objectKey: {
      type: String,
      required: true,
      unique: true,
    },

    storageProvider: {
      type: String,
      enum: ["cloudflare-r2", "oracle-oci"],
      required: true,
    },

    mimeType: {
      type: String,
      required: true,
    },

    size: {
      type: Number,
      required: true,
      min: 1,
    },

    checksum: {
      type: String,
      default: null,
    },

    status: {
      type: String,
      enum: ["pending", "completed", "deleting"],
      default: "pending",
    },

    ownerId: {
      type: String,
      required: true,
    },
  },
  { timestamps: true }
);

fileSchema.index({ ownerId: 1, createdAt: -1 });

export default mongoose.model("File", fileSchema);
