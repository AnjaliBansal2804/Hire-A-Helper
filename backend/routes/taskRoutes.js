import express from "express";
import { Router } from "express";
import { protect } from "../middleware/authMiddleware.js";
import {
  createTask,
  getMyTasks,
  getFeedTasks,
  updateTask,
  deleteTask,
  getUserStats,
} from "../controllers/task.controller.js";
import { upload } from "../middleware/multer.middleware.js";
const router = express.Router();

router.post("/addtask", protect, upload.single("image"), createTask);
router.get("/my", protect, getMyTasks);
router.get("/stats", protect, getUserStats);
router.get("/feed", protect, getFeedTasks);
router.patch("/:id", protect, updateTask);
router.delete("/:id", protect, deleteTask);

export default router;
