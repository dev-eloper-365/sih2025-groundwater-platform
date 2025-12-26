// Load environment variables FIRST before any other imports
import dotenv from "dotenv";

import express from "express";
import cors from "cors";

import gwChatRouter from "./routes/gwChat.js";
import gwMapRouter from "./routes/gwMap.js";
import { initLocationSearch } from "./services/locationSearch.js";
import logger from "./utils/logger.js";
import { requestLogger, errorHandler } from "./middleware/logging.js";

dotenv.config();
const app = express();
const PORT = process.env.PORT;

// Middleware
app.use(cors({
  origin: "*",
  methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization"],
  credentials: false
}));
app.use(express.json({ limit: "10mb" }));
app.use(requestLogger);

// Routes
app.use("/api/gw-chat", gwChatRouter);
app.use("/api/gw-map", gwMapRouter);

// Health check
app.get("/api/health", (_req, res) => {
  res.json({ status: "ok", timestamp: new Date().toISOString() });
});

// Error handler (must be last)
app.use(errorHandler);

// Initialize services and start server
async function start() {
  try {
    // Test database connection first by trying to query locations table
    logger.info("Testing database connection...");
    
    // Initialize location search for groundwater queries (this will test the connection)
    await initLocationSearch();
    logger.info("Location search initialized successfully");

    app.listen(PORT, () => {
      logger.info(`Server running on http://localhost:${PORT}`);
    });
  } catch (error) {
    logger.error(error, "Failed to start server");
    logger.error("Make sure PostgreSQL is running: docker-compose up -d postgres");
    process.exit(1);
  }
}

start();
