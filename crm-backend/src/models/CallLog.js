import mongoose from "mongoose";

const callLogSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    customerName: {
      type: String,
      required: true,
    },

    phone: {
      type: String,
    },

    date: {
      type: Date,
      required: true,
    },

    duration: {
      type: String, // "5m 30s" or "00:05:30"
    },

    status: {
  type: String,
  enum: ["Completed", "Missed", "Follow-up Required"],
  default: "Completed",
}
,

    notes: {
      type: String,
    },
  },
  { timestamps: true }
);

export default mongoose.model("CallLog", callLogSchema);
