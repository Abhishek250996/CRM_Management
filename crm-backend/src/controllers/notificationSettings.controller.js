import NotificationSettings from "../models/NotificationSettings.js";

export const getNotificationSettings = async (req, res) => {
  const settings = await NotificationSettings.findOne({ user: req.user.id });

  res.json(
    settings || {
      email: true,
      sms: false,
      push: true,
      newLead: true,
      dealClosed: true,
      followUpReminder: false,
    }
  );
};

export const updateNotificationSettings = async (req, res) => {
  const settings = await NotificationSettings.findOneAndUpdate(
    { user: req.user.id },
    { ...req.body, user: req.user.id },
    { upsert: true, new: true }
  );

  res.json(settings);
};
