import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },

  // Thống kê học tập
  totalChats: { type: Number, default: 0 },
  totalVoiceSessions: { type: Number, default: 0 },
  vocabLearned: { type: Number, default: 0 },

  createdAt: { type: Date, default: Date.now }
});

export default mongoose.model("User", userSchema);
