// backend/src/routes/chatRoutes.js
import express from "express";
import {
  sendMessage,
  getChatHistory,
  getSession,
  deleteSession,
  explainWordPhrase,
} from "../controllers/chatController.js";
import { protect } from "../middleware/auth.js";
import { checkEnglishRelated } from "../middleware/filter.js";

const router = express.Router();

// All routes are protected
router.use(protect);

router.post("/", checkEnglishRelated, sendMessage);
router.get("/history", getChatHistory);
router.get("/session/:id", getSession);
router.delete("/session/:id", deleteSession);
router.post("/explain", explainWordPhrase);

export default router;