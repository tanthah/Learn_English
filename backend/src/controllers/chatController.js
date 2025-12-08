// backend/src/controllers/chatController.js
import ChatHistory from "../models/ChatHistory.js";
import User from "../models/User.js";
import { chatWithDeepSeek, explainWord } from "../services/deepseekService.js";

// @desc    Send message to AI
// @route   POST /api/chat
export const sendMessage = async (req, res) => {
  try {
    const { message, sessionId, rolePlay } = req.body;
    const userId = req.user.id;

    // Kiểm tra message bị block
    if (req.body.isBlocked) {
      return res.json({
        success: true,
        message: req.body.message,
        isBlocked: true,
      });
    }

    // Tìm hoặc tạo session
    let chatSession;
    if (sessionId) {
      chatSession = await ChatHistory.findById(sessionId);
    }

    if (!chatSession) {
      chatSession = await ChatHistory.create({
        userId,
        sessionName: rolePlay ? `${rolePlay} practice` : "Chat session",
        rolePlay,
      });
    }

    // Thêm user message
    chatSession.messages.push({
      role: "user",
      content: message,
    });

    // Chuẩn bị messages cho API
    const apiMessages = chatSession.messages.map(msg => ({
      role: msg.role,
      content: msg.content,
    }));

    // Gọi DeepSeek AI
    const aiResponse = await chatWithDeepSeek(apiMessages, rolePlay);

    if (aiResponse.success) {
      // Thêm AI response
      chatSession.messages.push({
        role: "assistant",
        content: aiResponse.message,
      });

      await chatSession.save();

      // Cập nhật user stats
      await User.findByIdAndUpdate(userId, {
        $inc: { totalChats: 1 },
      });

      res.json({
        success: true,
        message: aiResponse.message,
        sessionId: chatSession._id,
      });
    } else {
      res.status(500).json({
        success: false,
        message: "AI service error",
        error: aiResponse.error,
      });
    }
  } catch (error) {
    console.error("Chat error:", error);
    res.status(500).json({
      success: false,
      message: "Failed to send message",
      error: error.message,
    });
  }
};

// @desc    Get chat history
// @route   GET /api/chat/history
export const getChatHistory = async (req, res) => {
  try {
    const userId = req.user.id;
    const { page = 1, limit = 10 } = req.query;

    const sessions = await ChatHistory.find({ userId })
      .sort({ updatedAt: -1 })
      .skip((page - 1) * limit)
      .limit(parseInt(limit));

    const total = await ChatHistory.countDocuments({ userId });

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
    console.error("Get history error:", error);
    res.status(500).json({
      success: false,
      message: "Failed to get history",
      error: error.message,
    });
  }
};

// @desc    Get specific session
// @route   GET /api/chat/session/:id
export const getSession = async (req, res) => {
  try {
    const session = await ChatHistory.findById(req.params.id);

    if (!session) {
      return res.status(404).json({
        success: false,
        message: "Session not found",
      });
    }

    // Check ownership
    if (session.userId.toString() !== req.user.id) {
      return res.status(403).json({
        success: false,
        message: "Not authorized",
      });
    }

    res.json({
      success: true,
      session,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to get session",
      error: error.message,
    });
  }
};

// @desc    Delete session
// @route   DELETE /api/chat/session/:id
export const deleteSession = async (req, res) => {
  try {
    const session = await ChatHistory.findById(req.params.id);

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

// @desc    Explain word/phrase
// @route   POST /api/chat/explain
export const explainWordPhrase = async (req, res) => {
  try {
    const { word } = req.body;

    const result = await explainWord(word);

    if (result.success) {
      res.json({
        success: true,
        explanation: result.explanation,
      });
    } else {
      res.status(500).json({
        success: false,
        message: "Failed to explain",
        error: result.error,
      });
    }
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to explain word",
      error: error.message,
    });
  }
};