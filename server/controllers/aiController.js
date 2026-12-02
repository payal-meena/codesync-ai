import axios from "axios";
import { GoogleGenAI } from "@google/genai";
import Room from "../models/Room.js";

// 1. Code Execution using Compiler Explorer (Godbolt) API
export const executeCode = async (req, res) => {
  try {
    let { language, code } = req.body;

     if (language === "java") {
      code = code.replace(/public\s+class\s+/g, "class ");
    }


    const compilerMap = {
      java: "java2100",
      javascript: "v8trunk",
      python: "python312",
      cpp: "g141",
    };

    const compilerId = compilerMap[language] || "java2100";
    const endpoint = ["https:/", "godbolt.org", "api", "compiler", compilerId, "compile"].join("/");

    const response = await axios.post(
      endpoint,
      {
        source: code,
        options: {
          userArguments: "",
          executeParameters: { args: [], stdin: "" },
          compilerOptions: { executorRequest: true },
          filters: { execute: true },
        },
      },
      {
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
      }
    );

    const stdout = response.data.stdout?.map((line) => line.text).join("\n");
    const stderr = response.data.stderr?.map((line) => line.text).join("\n");

    const output = stdout || stderr || "Program executed with no output.";
    res.json({ output });
  } catch (error) {
    console.error("Execution Error:", error.response?.data || error.message);
    res.status(500).json({ message: "Code execution failed", error: error.message });
  }
};

// Helper function to wait (for retry on 503 traffic spike)
const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

// 2. AI Code Review using Gemini 3.8 Flash with Retry Logic
export const generateAIFeedback = async (req, res) => {
  try {
    const { roomId, code, language } = req.body;
    const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

    const prompt =
      "You are a senior technical interviewer. Analyze this " +
      language +
      " code written by a candidate during an interview. Do NOT use LaTeX math symbols like $...$; write Big-O complexity in plain text like O(1) or O(n). Provide a concise evaluation covering:\n" +
      "1. Code Correctness & Logic\n" +
      "2. Time & Space Complexity (Big-O)\n" +
      "3. Code Quality & Improvements\n" +
      "4. Overall Score out of 10.\n\nCode:\n" +
      code;

    let response;
    for (let attempt = 1; attempt <= 3; attempt++) {
      try {
        response = await ai.models.generateContent({
          model: "gemini-3.8-flash",
          contents: prompt,
        });
        break; // Success! Exit loop
      } catch (err) {
        if (attempt === 3) throw err; // Throw error after 3 attempts
        await delay(2000); // Wait 2 seconds before retrying
      }
    }

    const feedback = response.text;

    await Room.findOneAndUpdate({ roomId }, { aiFeedback: feedback, status: "completed" });

    res.json({ feedback });
  } catch (error) {
    console.error("AI Error Details:", error.response?.data || error.message);
    res.status(500).json({ message: "AI Feedback failed", error: error.message });
  }
};
