import express from "express";
import { registerUser, verifyOTP, loginUser } from "../controllers/user.controller.js";
import { protect } from "../middleware/authMiddleware.js";
import { authorizeRoles } from "../middleware/roleMiddleware.js";

const router = express.Router();

// Public routes
router.post("/register", registerUser);
router.post("/verify-otp", verifyOTP);
router.post("/login", loginUser);

// Protected routes
router.get("/profile", protect, (req, res) => res.json({ user: req.user }));

// Example: Only customer can add tasks
router.post("/tasks", protect, authorizeRoles("customer"), (req, res) => {
  res.json({ message: "Task created by customer" });
});

// Example: Only helper can accept tasks
router.post("/accept-task/:id", protect, authorizeRoles("helper"), (req, res) => {
  res.json({ message: `Helper ${req.user.firstName} accepted task ${req.params.id}` });
});

export default router;
