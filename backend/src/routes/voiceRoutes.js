// backend/src/routes/voiceRoutes.js
import express from "express";
import {
  practiceVoice,
  getVoiceHistory,
  deleteVoiceSession,
} from "../controllers/voiceController.js";
import { protect } from "../middleware/auth.js";
import { upload } from "../middleware/upload.js";

const router = express.Router();

// All routes are protected
router.use(protect);

router.post("/practice", upload.single("audio"), practiceVoice);
router.get("/history", getVoiceHistory);
router.delete("/:id", deleteVoiceSession);

export default router;