import Task from '../models/task.model.js';
import { uploadOnCloudinary } from '../utils/cloudinary.js';

export const createTask = async (req, res) => {
  try {
    const { title, description, location, startTime, endTime, category } = req.body;

    if (!title || !description || !location || !startTime) {
      return res.status(400).json({ message: 'Please provide all required fields' });
    }

    const pictureLocalPath = req.file?.path;
    let pictureUrl = "";

    if (pictureLocalPath) {
        const cloudinaryResponse = await uploadOnCloudinary(pictureLocalPath);
        if (cloudinaryResponse) {
            pictureUrl = cloudinaryResponse.url;
        } else {
            console.log("Failed to upload picture to Cloudinary.");
        }
    }

    const task = await Task.create({
      title,
      description,
      location,
      start_time: startTime,
      end_time: endTime,
      category,
      picture: pictureUrl, 
      user_id: req.user.id
    });

    res.status(201).json(task);

  } catch (error) {
    res.status(400).json({ message: 'Could not create task', error: error.message });
  }
};

export const getMyTasks = async (req, res) => {
  try {
    // req.user is set by protect middleware
    const userId = req.user && (req.user._id || req.user.id);
    if (!userId) return res.status(401).json({ message: "Not authorized" });

    // Optional: support query params for pagination, filtering, status, etc.
    const { page = 1, limit = 20, status } = req.query;
    const filter = { user_id: userId };
    if (status) filter.status = status;

    const skip = (Math.max(1, page) - 1) * Math.max(1, limit);

    // adjust projection if you want to hide fields
    const tasks = await Task.find(filter)
      .sort({ createdAt: -1 })
      .skip(Number(skip))
      .limit(Number(limit))
      .lean();

    const total = await Task.countDocuments(filter);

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
    return res.status(500).json({ message: "Server error", error: err.message });
  }
};
export const getFeedTasks = async (req, res) => {
  try {
    const userId = req.user._id; // Current logged-in user

    // Optional query params for pagination/filtering
    const { page = 1, limit = 20, status = 'open', category } = req.query;
    const skip = (Math.max(1, page) - 1) * Math.max(1, limit);

    // Build filter: tasks not created by current user and optional status/category
    const filter = {
      user_id: { $ne: userId }, // $ne = not equal
      status: status, // only open tasks
    };
    if (category) filter.category = category;

    // Fetch tasks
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

// PATCH /api/tasks/:id - update a task
export const updateTask = async (req, res) => {
  try {
    const taskId = req.params.id;
    const userId = req.user.id && (req.user._id || req.user.id);
    if (!userId) return res.status(401).json({ message: "Not authorized" });

    // Ensure the task belongs to the logged-in user
    const task = await Task.findOne({ _id: taskId, user_id: userId });
    if (!task) return res.status(404).json({ message: "Task not found" });

    // Update only provided fields (partial update)
    const updatedTask = await Task.findByIdAndUpdate(taskId, req.body, {
      new: true,
      runValidators: true,
    });

    return res.status(200).json({ message: "Task updated successfully", task: updatedTask });
  } catch (err) {
    console.error("updateTask error:", err);
    return res.status(500).json({ message: "Error updating task", error: err.message });
  }
};

// DELETE /api/tasks/:id - delete a task
export const deleteTask = async (req, res) => {
  try {
    const taskId = req.params.id;
    const userId = req.user.id && (req.user._id || req.user.id);
    if (!userId) return res.status(401).json({ message: "Not authorized" });

    // Ensure the task belongs to the logged-in user
    const task = await Task.findOne({ _id: taskId, user_id: userId });
    if (!task) return res.status(404).json({ message: "Task not found" });

    await Task.findByIdAndDelete(taskId);
    return res.status(200).json({ message: "Task deleted successfully" });
  } catch (err) {
    console.error("deleteTask error:", err);
    return res.status(500).json({ message: "Error deleting task", error: err.message });
  }
};


