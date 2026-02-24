import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { chatWithGemini, listModels } from "./gemini.js";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

// Call listModels on startup
listModels();

app.post("/chat", async (req, res) => {
  try {
    const { message } = req.body;

    if (!message) {
      return res.status(400).json({ error: "Message is required" });
    }

    const reply = await chatWithGemini(message);

    res.json({ reply });
  } catch (error) {
    console.error("Server Error:", error);
    res.status(500).json({ error: "Gemini failed" });
  }
});

app.listen(5000, () => {
  console.log("✅ Backend running at http://localhost:5000");
});