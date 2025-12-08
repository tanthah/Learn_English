// backend/src/routes/fileRoutes.js
import express from "express";
import {
  uploadFile,
  getFileHistory,
  deleteFile,
} from "../controllers/fileController.js";
import { protect } from "../middleware/auth.js";
import { upload } from "../middleware/upload.js";

const router = express.Router();

// All routes are protected
router.use(protect);

router.post("/upload", upload.single("file"), uploadFile);
router.get("/", getFileHistory);
router.delete("/:id", deleteFile);

export default router;