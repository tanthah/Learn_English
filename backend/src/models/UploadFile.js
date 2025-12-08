// backend/src/models/UploadFile.js
import mongoose from "mongoose";

const uploadFileSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  fileName: { type: String, required: true },
  filePath: { type: String, required: true },
  fileType: { type: String },
  fileSize: { type: Number },
  
  purpose: { type: String, enum: ["summary", "translation", "vocab_extract", "grammar_check"] },
  
  extractedText: { type: String },
  aiSummary: { type: String },
  vocabList: [{ word: String, definition: String, example: String }],
  
  processingStatus: {
    type: String,
    enum: ["pending", "processing", "done", "error"],
    default: "pending"
  },
  errorMessage: { type: String },
  
  isEnglishRelated: { type: Boolean, default: true },
  createdAt: { type: Date, default: Date.now }
});

export default mongoose.model("UploadFile", uploadFileSchema);