
import mongoose from "mongoose";

const storageAccountSchema = new mongoose.Schema(
  {
    provider: {
      type: String,
      enum: ["cloudflare-r2", "oracle-oci"],
      required: true,
      unique: true,
    },

    enabled: {
      type: Boolean,
      default: true,
    },

    priority: {
      type: Number,
      required: true,
    },

    maxBytes: {
      type: Number,
      required: true,
    },

    usedBytes: {
      type: Number,
      default: 0,
    },

    reservedBytes: {
      type: Number,
      default: 0,
    },
  },
  { timestamps: true }
);

export default mongoose.model(
  "StorageAccount",
  storageAccountSchema
);
