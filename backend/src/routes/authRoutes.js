// backend/src/routes/authRoutes.js
import express from "express";
import passport from "passport";
import {
  register,
  verifyOTPCode,
  resendOTP,
  login,
  getMe,
  forgotPassword,
  resetPassword,
  changePassword,
  googleCallback,
} from "../controllers/authController.js";
import { protect } from "../middleware/auth.js";
// import {
//   registerValidation,
//   loginValidation,
//   otpValidation,
//   changePasswordValidation,
//   validateRequest,
// } from "../middleware/validator.js";

const router = express.Router();

// Public routes
router.post("/register", registerValidation, validateRequest, register);
router.post("/verify-otp", otpValidation, validateRequest, verifyOTPCode);
router.post("/resend-otp", resendOTP);
router.post("/login", loginValidation, validateRequest, login);
router.post("/forgot-password", forgotPassword);
router.post("/reset-password", resetPassword);

// Google OAuth
router.get(
  "/google",
  passport.authenticate("google", { scope: ["profile", "email"] })
);
router.get(
  "/google/callback",
  passport.authenticate("google", { session: false, failureRedirect: "/login" }),
  googleCallback
);

// Protected routes
router.get("/me", protect, getMe);
router.put(
  "/change-password",
  protect,
  changePasswordValidation,
  validateRequest,
  changePassword
);

export default router;