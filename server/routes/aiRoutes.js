import express from "express";
import {executeCode, generateAIFeedback } from "../controllers/aiController.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();
router.post("/run", protect, executeCode);
router.post("/feedback", protect, generateAIFeedback);

export default router;
