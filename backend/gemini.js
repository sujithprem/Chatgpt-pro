import { GoogleGenerativeAI } from "@google/generative-ai";
import dotenv from "dotenv";

dotenv.config();

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

// Function to list available models via REST API
export async function listModels() {
  try {
    const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models?key=${process.env.GEMINI_API_KEY}`);
    const data = await response.json();
    console.log("Available models:", data.models ? data.models.map(m => m.name) : data);
  } catch (error) {
    console.error("List models error:", error);
  }
}

// Use a supported model (e.g., "gemini-2.5-flash" from the list)
const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });

export async function chatWithGemini(message) {
  try {
    const result = await model.generateContent(message);
    return result.response.text();
  } catch (error) {
    console.error("Gemini API Error:", error);
    throw new Error("Failed to get response from Gemini");
  }
}