import Notification from "../models/notification.model.js";

export const getNotifications = async (req, res) => {
  try {
    const notifications = await Notification.find({
      user_id: req.user.id,
    })
      .sort({ createdAt: -1 })
      .select("_id user_id body createdAt updatedAt status");
    res.json(notifications);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
