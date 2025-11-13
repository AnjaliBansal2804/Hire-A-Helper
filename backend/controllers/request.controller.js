import Request from "../models/request.model.js";
import Task from "../models/task.model.js";
import Notification from "../models/notification.model.js";
import mongoose from "mongoose";

export const sendRequest = async (req, res) => {
  try {
    const { taskId } = req.params;
    const requesterId = req.user.id;

    const task = await Task.findById(taskId);
    if (!task) return res.status(404).json({ message: "Task not found." });
    if (task.user_id.toString() === requesterId) {
      return res
        .status(400)
        .json({ message: "You cannot request your own task." });
    }

    const existing = await Request.findOne({
      task: taskId,
      requester: requesterId,
    });
    if (existing)
      return res
        .status(400)
        .json({ message: "You have already requested this task." });

    const newRequest = await Request.create({
      task: taskId,
      requester: requesterId,
    });
    await Notification.create({
      user_id: task.user_id,
      body: `New request received for your task "${task.title}".`,
      status: "Pending",
    });
    res.status(201).json(newRequest);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const getReceivedRequests = async (req, res) => {
  try {
    const ownerId = req.user.id;
    const requests = await Request.find()
      .populate({
        path: "task",
        match: { user_id: ownerId },
      })
      .populate("requester", "-password");
    const filtered = requests.filter((r) => r.task !== null);
    res.json(filtered);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const getSentRequests = async (req, res) => {
  try {
    const requesterId = req.user.id;
    const requests = await Request.find({ requester: requesterId })
      .populate({
        path: "task",
        populate: {
          path: "user_id",
          select: "firstName lastName",
        },
      })
      .populate("requester", "-password");
    res.json(requests);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const acceptRequest = async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.requestId)) {
      return res.status(400).json({ message: "Invalid requestId" });
    }
    const request = await Request.findById(req.params.requestId).populate(
      "task"
    );
    if (!request) return res.status(404).json({ message: "Request not found" });
    if (request.task.user_id.toString() !== req.user.id) {
      return res.status(403).json({ message: "Not authorized" });
    }
    request.status = "accepted";
    await request.save();

    await Notification.create({
      user_id: request.requester,
      body: `Your request for task "${request.task.title}" was rejected.`,
      status: "Rejected",
    });

    res.json({ message: "Request rejected", request });
  } catch (e) {
    res.status(500).json({ message: e.message });
  }
};

export const getRequestStats = async (req, res) => {
  try {
    const userId = req.user && (req.user._id || req.user.id);
    if (!userId) return res.status(401).json({ message: "Not authorized" });

    const userTasks = await Task.find({ user_id: userId });
    const taskIds = userTasks.map((t) => t._id);

    const receivedRequests = await Request.countDocuments({
      task: { $in: taskIds },
    });

    const sentRequests = await Request.countDocuments({
      requester: userId,
    });

    res.status(200).json({
      sentRequests,
      receivedRequests,
    });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const rejectRequest = async (req, res) => {
  try {
    if (!mongoose.isValidObjectId(req.params.requestId)) {
      return res.status(400).json({ message: "Invalid requestId" });
    }
    const request = await Request.findById(req.params.requestId).populate(
      "task"
    );
    if (!request) return res.status(404).json({ message: "Request not found" });
    if (request.task.user_id.toString() !== req.user.id) {
      return res.status(403).json({ message: "Not authorized" });
    }
    request.status = "rejected";
    await request.save();

    await Notification.create({
      user_id: request.requester,
      body: `Your request for task "${request.task.title}" was rejected.`,
      status: "Rejected",
    });

    res.json({ message: "Request rejected", request });
  } catch (e) {
    res.status(500).json({ message: e.message });
  }
};
