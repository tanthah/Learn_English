// backend/src/controllers/userController.js
import User from "../models/User.js";
import ChatHistory from "../models/ChatHistory.js";
import VoiceSession from "../models/VoiceSession.js";

// @desc    Get all users (Admin)
// @route   GET /api/users
export const getAllUsers = async (req, res) => {
  try {
    const { page = 1, limit = 10, search } = req.query;
    
    let query = {};
    if (search) {
      query = {
        $or: [
          { name: { $regex: search, $options: "i" } },
          { email: { $regex: search, $options: "i" } },
        ],
      };
    }

    const users = await User.find(query)
      .select("-password")
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(parseInt(limit));

    const total = await User.countDocuments(query);

    res.json({
      success: true,
      users,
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
      message: "Failed to get users",
      error: error.message,
    });
  }
};

// @desc    Get user by ID (Admin)
// @route   GET /api/users/:id
export const getUserById = async (req, res) => {
  try {
    const user = await User.findById(req.params.id).select("-password");

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    res.json({
      success: true,
      user,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to get user",
      error: error.message,
    });
  }
};

// @desc    Update user profile
// @route   PUT /api/users/profile
export const updateUser = async (req, res) => {
  try {
    const { name, avatar } = req.body;
    
    const user = await User.findById(req.user.id);

    if (name) user.name = name;
    if (avatar) user.avatar = avatar;

    await user.save();

    res.json({
      success: true,
      message: "Profile updated",
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        avatar: user.avatar,
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to update profile",
      error: error.message,
    });
  }
};

// @desc    Delete user (Admin)
// @route   DELETE /api/users/:id
export const deleteUser = async (req, res) => {
  try {
    const user = await User.findById(req.params.id);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    // Xóa tất cả dữ liệu liên quan
    await ChatHistory.deleteMany({ userId: user._id });
    await VoiceSession.deleteMany({ userId: user._id });
    await user.deleteOne();

    res.json({
      success: true,
      message: "User deleted successfully",
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to delete user",
      error: error.message,
    });
  }
};

// @desc    Get user statistics
// @route   GET /api/users/profile
export const getUserStats = async (req, res) => {
  try {
    const userId = req.user.id;

    const user = await User.findById(userId).select("-password");
    
    // Lấy thống kê chi tiết
    const totalChats = await ChatHistory.countDocuments({ userId });
    const totalVoiceSessions = await VoiceSession.countDocuments({ userId });
    
    // Lấy session gần nhất
    const recentChats = await ChatHistory.find({ userId })
      .sort({ updatedAt: -1 })
      .limit(5)
      .select("sessionName topic updatedAt");

    const recentVoice = await VoiceSession.find({ userId })
      .sort({ updatedAt: -1 })
      .limit(5)
      .select("sessionName overallRating updatedAt");

    res.json({
      success: true,
      user,
      stats: {
        totalChats,
        totalVoiceSessions,
        vocabLearned: user.vocabLearned,
        studyTime: user.studyTime,
      },
      recentActivity: {
        chats: recentChats,
        voice: recentVoice,
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to get user stats",
      error: error.message,
    });
  }
};
