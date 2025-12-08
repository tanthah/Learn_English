// backend/src/controllers/voiceController.js
import VoiceSession from "../models/VoiceSession.js";
import User from "../models/User.js";
import { speechToTextService } from "../services/sttService.js";
import { textToSpeechService } from "../services/ttsService.js";
import { analyzePronunciation } from "../services/deepseekService.js";
import path from "path";

// @desc    Upload and process voice
// @route   POST /api/voice/practice
export const practiceVoice = async (req, res) => {
  try {
    const userId = req.user.id;
    const audioFile = req.file;

    if (!audioFile) {
      return res.status(400).json({
        success: false,
        message: "No audio file provided",
      });
    }

    // Convert speech to text
    const sttResult = await speechToTextService(audioFile.path);

    if (!sttResult.success) {
      return res.status(500).json({
        success: false,
        message: "Failed to process audio",
        error: sttResult.error,
      });
    }

    // Analyze pronunciation with AI
    const analysis = await analyzePronunciation(sttResult.transcript);

    // Create voice session
    const session = await VoiceSession.create({
      userId,
      audioInputPath: audioFile.path,
      transcript: sttResult.transcript,
      aiResponseText: analysis.analysis,
      pronunciationScore: 75, // Parse from AI response
      fluencyScore: 70,
      grammarScore: 80,
      overallRating: 4,
      feedback: analysis.analysis,
    });

    // Generate TTS response
    const ttsPath = path.join(
      "uploads/audio",
      `tts-${Date.now()}.mp3`
    );
    await textToSpeechService(analysis.analysis, ttsPath);
    session.aiAudioOutputPath = ttsPath;
    await session.save();

    // Update user stats
    await User.findByIdAndUpdate(userId, {
      $inc: { totalVoiceSessions: 1 },
    });

    res.json({
      success: true,
      session: {
        id: session._id,
        transcript: session.transcript,
        feedback: session.feedback,
        scores: {
          pronunciation: session.pronunciationScore,
          fluency: session.fluencyScore,
          grammar: session.grammarScore,
          overall: session.overallRating,
        },
        audioPath: session.aiAudioOutputPath,
      },
    });
  } catch (error) {
    console.error("Voice practice error:", error);
    res.status(500).json({
      success: false,
      message: "Failed to process voice",
      error: error.message,
    });
  }
};

// @desc    Get voice history
// @route   GET /api/voice/history
export const getVoiceHistory = async (req, res) => {
  try {
    const userId = req.user.id;
    const { page = 1, limit = 10 } = req.query;

    const sessions = await VoiceSession.find({ userId })
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(parseInt(limit));

    const total = await VoiceSession.countDocuments({ userId });

    res.json({
      success: true,
      sessions,
      pagination: {
        page: parseInt(page),
        limit: parseInt(limit),
        total,
        pages: Math.ceil(total / limit),
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to get voice history",
      error: error.message,
    });
  }
};

// @desc    Delete voice session
// @route   DELETE /api/voice/:id
export const deleteVoiceSession = async (req, res) => {
  try {
    const session = await VoiceSession.findById(req.params.id);

    if (!session) {
      return res.status(404).json({
        success: false,
        message: "Session not found",
      });
    }

    if (session.userId.toString() !== req.user.id) {
      return res.status(403).json({
        success: false,
        message: "Not authorized",
      });
    }

    await session.deleteOne();

    res.json({
      success: true,
      message: "Session deleted",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to delete session",
      error: error.message,
    });
  }
};
