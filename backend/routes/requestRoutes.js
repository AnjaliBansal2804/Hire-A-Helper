import express from "express";
import { protect } from "../middleware/authMiddleware.js";
import {
  sendRequest,
  getReceivedRequests,
  getSentRequests,
  acceptRequest,
  rejectRequest,
  getRequestStats,
} from "../controllers/request.controller.js";

const router = express.Router();

router.post("/:taskId", protect, sendRequest);
router.get("/stats/all", protect, getRequestStats);
router.get("/received/all", protect, getReceivedRequests);
router.get("/sent/all", protect, getSentRequests);
router.patch("/:requestId/accept", protect, acceptRequest);
router.patch("/:requestId/reject", protect, rejectRequest);

export default router;
