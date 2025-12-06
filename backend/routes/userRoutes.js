import express from "express";
import {
  registerUser,
  loginUser,
  verifyOtp,
  forgotPassword,
  verifyPasswordResetOtp,
  resetPassword,
  updateProfile,
} from "../controllers/user.controller.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/register", registerUser);
router.post("/verify-otp", verifyOtp);
router.post("/login", loginUser);
router.post("/forgot-password", forgotPassword);
router.post("/verify-password-reset-otp", verifyPasswordResetOtp);
router.post("/reset-password", resetPassword);
router.get("/profile", protect, (req, res) => {
  res.json({ message: "Profile data", user: req.user });
});

router.put("/profile", protect, updateProfile);

export default router;
