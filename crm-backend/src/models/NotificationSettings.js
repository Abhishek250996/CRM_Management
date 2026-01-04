import mongoose from "mongoose";

const notificationSettingsSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      unique: true,
      required: true,
    },
    email: Boolean,
    sms: Boolean,
    push: Boolean,
    newLead: Boolean,
    dealClosed: Boolean,
    followUpReminder: Boolean,
  },
  { timestamps: true }
);

export default mongoose.model("NotificationSettings", notificationSettingsSchema);
