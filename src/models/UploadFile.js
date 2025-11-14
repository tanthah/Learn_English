import mongoose from "mongoose";

const uploadFileSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  fileName: { type: String, required: true },
  filePath: { type: String, required: true },
  fileType: { type: String },             // pdf, docx, txt, image...
  purpose: { type: String },              // summary, translation, vocab_extract...

  extractedText: { type: String },        // nếu có OCR hoặc text extraction
  aiSummary: { type: String },            // tóm tắt hoặc kết quả AI tạo ra

  processingStatus: { 
    type: String, 
    enum: ["pending", "done", "error"], 
    default: "pending" 
  },

  isEnglishRelated: { type: Boolean, default: true },

  createdAt: { type: Date, default: Date.now }
});

export default mongoose.model("UploadFile", uploadFileSchema);
