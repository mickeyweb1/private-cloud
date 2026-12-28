
import express from "express";
import cors from "cors";
import helmet from "helmet";
import rateLimit from "express-rate-limit";
import dotenv from "dotenv";

import connectDB from "./config/db.js";

dotenv.config();

const app = express();

app.use(helmet());
app.use(cors());
app.use(express.json({ limit: "1mb" }));

app.use(
  rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 200,
  })
);

app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "Private Cloud API is running.",
  });
});

app.get("/api/health", (req, res) => {
  res.json({
    success: true,
    database:
      req.app.locals.databaseConnected
        ? "connected"
        : "disconnected",
    timestamp: new Date().toISOString(),
  });
});

const startServer = async () => {
  await connectDB();

  app.locals.databaseConnected = true;

  const PORT = process.env.PORT || 5000;

  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
};

startServer();
