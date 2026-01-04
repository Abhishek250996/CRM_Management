import mongoose from "mongoose";

const companySettingsSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      unique: true, // one settings per user
    },

    companyName: {
      type: String,
      default: "",
    },
    address: {
      type: String,
      default: "",
    },
    timezone: {
      type: String,
      default: "",
    },
    currency: {
      type: String,
      default: "",
    },
    emailNotifications: {
      type: Boolean,
      default: false,
    },
    smsNotifications: {
      type: Boolean,
      default: false,
    },
  },
  { timestamps: true }
);

export default mongoose.model("CompanySettings", companySettingsSchema);
