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