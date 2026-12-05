
import "dotenv/config";
import express from "express";
import cors from "cors";
import feedbackRouter from "./routes/feedback.routes.js";

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json({ limit: "10kb" }));

// API routes
app.use("/api/feedback", feedbackRouter);

// Start server
app.listen(PORT, () => {
  console.log(`Feedback API server running on port ${PORT}`);
});
