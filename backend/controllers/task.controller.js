import Task from "../models/task.model.js";
import { uploadOnCloudinary } from "../utils/cloudinary.js";
import path from "path";

export const createTask = async (req, res) => {
  try {
    const { title, description, location, category, company, companyDescription, mode, additionalDetails, startTime, endTime } = req.body;
    const image = req.file ? `/uploads/${req.file.filename}` : null;

    if (!title || !description || !location || !startTime) {
      return res
        .status(400)
        .json({ message: "Please provide all required fields" });
    }

    let pictureUrl = '';

    if (req.file) {
      // Validate file type manually (double-check safety)
      const allowed = /jpeg|jpg|png/;
      const extname = allowed.test(path.extname(req.file.originalname).toLowerCase());
      const mimetype = allowed.test(req.file.mimetype);

      if (!extname || !mimetype) {
        return res.status(400).json({ message: 'Only image files are allowed' });
      }

      const cloudinaryResponse = await uploadOnCloudinary(req.file.path);
      if (cloudinaryResponse) {
        pictureUrl = cloudinaryResponse.url;
      } else {
        console.log('⚠️ Failed to upload picture to Cloudinary');
      }
    }

    const userId = req.user && (req.user._id || req.user.id);

    const task = await Task.create({
      user_id: req.user._id,
      title,
      description,
      location,
      start_time: startTime,
      end_time: endTime,
      category,
      company,
      companyDescription,
      mode,
      additionalDetails,
      image: pictureUrl
    });

    res.status(201).json(task);
  } catch (error) {
    console.error("createTask error:", error);
    res.status(400).json({ message: 'Could not create task', error: error.message ,stack: error.stack});
  }
};

export const getMyTasks = async (req, res) => {
  try {
    const userId = req.user && (req.user._id || req.user.id);
    if (!userId) return res.status(401).json({ message: "Not authorized" });

    const { page = 1, limit = 20, status } = req.query;
    const filter = { user_id: userId };
    if (status) filter.status = status;

    const skip = (Math.max(1, page) - 1) * Math.max(1, limit);

    const tasks = await Task.find(filter)
      .sort({ createdAt: -1 })
      .skip(Number(skip))
      .limit(Number(limit))
      .lean();

    const total = await Task.countDocuments(filter);
    tasks.forEach(t => {
        if (t.picture && !t.image) t.image = t.picture;
      });

    return res.status(200).json({
      message: "Tasks fetched successfully",
      count: tasks.length,
      total,
      page: Number(page),
      limit: Number(limit),
      tasks,
    });
  } catch (err) {
    console.error("getMyTasks error:", err);
    return res
      .status(500)
      .json({ message: "Server error", error: err.message });
  }
};
export const getFeedTasks = async (req, res) => {
  try {
    const userId = req.user._id;

    const { page = 1, limit = 20, status = "open", category } = req.query;
    const skip = (Math.max(1, page) - 1) * Math.max(1, limit);

    const filter = {
      user_id: { $ne: userId },
      status: status,
    };
    if (category) filter.category = category;

    const tasks = await Task.find(filter)
      .populate({
        path: "user_id",
        select: "firstName lastName avatarUrl location",
      })
      .sort({ createdAt: -1 })
      .skip(Number(skip))
      .limit(Number(limit))
      .lean();

    const total = await Task.countDocuments(filter);
    tasks.forEach(t => {
       if (t.picture && !t.image) t.image = t.picture;
      });

    res.status(200).json({
      message: "Feed tasks fetched successfully",
      count: tasks.length,
      total,
      page: Number(page),
      limit: Number(limit),
      tasks,
    });
  } catch (err) {
    console.error("getFeedTasks error:", err);
    res.status(500).json({ message: "Server error", error: err.message });
  }
};

export const updateTask = async (req, res) => {
  try {
    const taskId = req.params.id;
    const userId = req.user.id && (req.user._id || req.user.id);
    if (!userId) return res.status(401).json({ message: "Not authorized" });

    const task = await Task.findOne({ _id: taskId, user_id: userId });
    if (!task) return res.status(404).json({ message: "Task not found" });

    const updatedTask = await Task.findByIdAndUpdate(taskId, req.body, {
      new: true,
      runValidators: true,
    });

    return res
      .status(200)
      .json({ message: "Task updated successfully", task: updatedTask });
  } catch (err) {
    console.error("updateTask error:", err);
    return res
      .status(500)
      .json({ message: "Error updating task", error: err.message });
  }
};

export const deleteTask = async (req, res) => {
  try {
    const taskId = req.params.id;
    const userId = req.user.id && (req.user._id || req.user.id);
    if (!userId) return res.status(401).json({ message: "Not authorized" });

    const task = await Task.findOne({ _id: taskId, user_id: userId });
    if (!task) return res.status(404).json({ message: "Task not found" });

    await Task.findByIdAndDelete(taskId);
    return res.status(200).json({ message: "Task deleted successfully" });
  } catch (err) {
    console.error("deleteTask error:", err);
    return res
      .status(500)
      .json({ message: "Error deleting task", error: err.message });
  }
};

export const getUserStats = async (req, res) => {
  try {
    const userId = req.user && (req.user._id || req.user.id);
    if (!userId) return res.status(401).json({ message: "Not authorized" });

    const tasksPosted = await Task.countDocuments({ user_id: userId });

    res.status(200).json({
      tasksPosted,
    });
  } catch (err) {
    console.error("getUserStats error:", err);
    return res
      .status(500)
      .json({ message: "Error fetching stats", error: err.message });
  }
};

