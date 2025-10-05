import express from "express";
import {
  registerUser,
  loginUser,
  verifyOtp,
} from "../controllers/user.controller.js";
import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();


router.post("/register", registerUser);
router.post("/verify-otp", verifyOtp);
router.post("/login", loginUser);
router.get("/profile", protect, (req, res) => {
  res.json({ message: "Profile data", user: req.user });
});

export default router;
