import express from "express";
import { Router } from 'express';
import { protect } from '../middleware/authMiddleware.js';
import { createTask, getMyTasks, getFeedTasks } from '../controllers/task.controller.js';
import { upload } from '../middleware/multer.middleware.js';
const router = express.Router();

router.post('/addtask', protect, upload.single("picture"), createTask);
router.get('/my', protect, getMyTasks);
router.get('/feed', protect, getFeedTasks);
export default router;