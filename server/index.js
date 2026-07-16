import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import path from "path";

// Load environment variables supporting current working directory and parent folders
dotenv.config();
dotenv.config({ path: path.resolve(process.cwd(), "../.env") });

import { analyzeStartupIdea } from "./services/gemini.js";

const app = express();
const PORT = process.env.PORT || 5001;

// CORS configuration supporting local development
app.use(cors({
  origin: ["http://localhost:5173", "http://127.0.0.1:5173"],
  credentials: true
}));

app.use(express.json());

// Health check endpoint
app.get("/api/health", (req, res) => {
  res.json({
    status: "healthy",
    timestamp: new Date().toISOString(),
    geminiApiKeyConfigured: !!process.env.GEMINI_API_KEY
  });
});

// Analysis endpoint
app.post("/api/analyze", async (req, res) => {
  const { title, description } = req.body;

  if (!title || !description) {
    return res.status(400).json({ error: "Title and description are required." });
  }

  try {
    const analysis = await analyzeStartupIdea(title, description);
    res.json(analysis);
  } catch (error) {
    console.error("Analysis Error:", error.message);
    res.status(500).json({ error: error.message || "An error occurred while analyzing the idea." });
  }
});

app.listen(PORT, () => {
  console.log(`AegisMind Backend Server running on port ${PORT}`);
});
