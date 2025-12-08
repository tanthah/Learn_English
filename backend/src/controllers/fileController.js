// backend/src/controllers/fileController.js
import UploadFile from "../models/UploadFile.js";
import { chatWithDeepSeek } from "../services/deepseekService.js";
import fs from "fs";
import { promisify } from "util";

const readFile = promisify(fs.readFile);

// @desc    Upload and process file
// @route   POST /api/files/upload
export const uploadFile = async (req, res) => {
  try {
    const userId = req.user.id;
    const file = req.file;
    const { purpose } = req.body;

    if (!file) {
      return res.status(400).json({
        success: false,
        message: "No file provided",
      });
    }

    // Create file record
    const uploadedFile = await UploadFile.create({
      userId,
      fileName: file.originalname,
      filePath: file.path,
      fileType: file.mimetype,
      fileSize: file.size,
      purpose,
      processingStatus: "processing",
    });

    // Process file based on type
    try {
      let extractedText = "";

      if (file.mimetype === "text/plain") {
        extractedText = await readFile(file.path, "utf-8");
      }
      // Add more file type processing here

      uploadedFile.extractedText = extractedText;

      // Generate AI summary
      if (extractedText && purpose === "summary") {
        const summary = await chatWithDeepSeek([
          {
            role: "user",
            content: `Please summarize this text in English:\n\n${extractedText}`,
          },
        ]);

        if (summary.success) {
          uploadedFile.aiSummary = summary.message;
        }
      }

      uploadedFile.processingStatus = "done";
      await uploadedFile.save();

      res.json({
        success: true,
        file: uploadedFile,
      });
    } catch (error) {
      uploadedFile.processingStatus = "error";
      uploadedFile.errorMessage = error.message;
      await uploadedFile.save();

      throw error;
    }
  } catch (error) {
    console.error("File upload error:", error);
    res.status(500).json({
      success: false,
      message: "Failed to process file",
      error: error.message,
    });
  }
};

// @desc    Get file history
// @route   GET /api/files
export const getFileHistory = async (req, res) => {
  try {
    const userId = req.user.id;

    const files = await UploadFile.find({ userId })
      .sort({ createdAt: -1 })
      .select("-extractedText");

    res.json({
      success: true,
      files,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to get files",
      error: error.message,
    });
  }
};

// @desc    Delete file
// @route   DELETE /api/files/:id
export const deleteFile = async (req, res) => {
  try {
    const file = await UploadFile.findById(req.params.id);

    if (!file) {
      return res.status(404).json({
        success: false,
        message: "File not found",
      });
    }

    if (file.userId.toString() !== req.user.id) {
      return res.status(403).json({
        success: false,
        message: "Not authorized",
      });
    }

    // Delete physical file
    try {
      fs.unlinkSync(file.filePath);
    } catch (err) {
      console.error("Error deleting physical file:", err);
    }

    await file.deleteOne();

    res.json({
      success: true,
      message: "File deleted",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to delete file",
      error: error.message,
    });
  }
};
