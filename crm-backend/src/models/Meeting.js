import mongoose from "mongoose";

const meetingSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    customer: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Customer",
      required: true,
    },

    meetingDate: {
      type: Date,
      required: true,
    },

    type: {
      type: String,
      enum: ["Call", "Demo", "Follow-up", "In-Person"],
      default: "Call",
    },

    status: {
      type: String,
      enum: ["Scheduled", "Confirmed", "Completed"],
      default: "Scheduled",
    },
  },
  { timestamps: true }
);

export default mongoose.model("Meeting", meetingSchema);
