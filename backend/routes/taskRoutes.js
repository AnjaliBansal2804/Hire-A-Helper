import { Router } from 'express';
import { protect } from '../middleware/authMiddleware.js';
import { createTask } from '../controllers/task.controller.js';
import { upload } from '../middleware/multer.middleware.js';
const router = Router();

router.post('/addtask',upload.single('picture'), protect, createTask);
export default router;