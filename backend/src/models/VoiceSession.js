// backend/src/models/VoiceSession.js
import mongoose from "mongoose";

const voiceSessionSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  sessionName: { type: String, default: "Voice Practice" },
  topic: { type: String, default: "Speaking" },
  
  // File và văn bản
  audioInputPath: { type: String },
  transcript: { type: String },
  aiResponseText: { type: String },
  aiAudioOutputPath: { type: String },
  
  // Đánh giá
  pronunciationScore: { type: Number, min: 0, max: 100 },
  fluencyScore: { type: Number, min: 0, max: 100 },
  grammarScore: { type: Number, min: 0, max: 100 },
  overallRating: { type: Number, min: 1, max: 5 },
  
  feedback: { type: String },
  corrections: [{ 
    original: String, 
    corrected: String, 
    explanation: String 
  }],
  
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
});

voiceSessionSchema.pre("save", function(next) {
  this.updatedAt = Date.now();
  next();
});

export default mongoose.model("VoiceSession", voiceSessionSchema);