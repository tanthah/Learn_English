import mongoose from "mongoose";

const voiceSessionSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  sessionName: { type: String, default: "Voice Practice" },
  topic: { type: String, default: "Speaking" },

  // File và văn bản
  audioInputPath: { type: String },       // file người dùng nói
  transcript: { type: String },           // văn bản chuyển từ STT
  aiResponseText: { type: String },       // nội dung phản hồi AI
  aiAudioOutputPath: { type: String },    // file âm thanh AI TTS

  rating: { type: Number, min: 1, max: 5 }, // đánh giá AI về phát âm
  feedback: { type: String },               // góp ý của AI

  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
});

voiceSessionSchema.pre("save", function (next) {
  this.updatedAt = Date.now();
  next();
});

export default mongoose.model("VoiceSession", voiceSessionSchema);
