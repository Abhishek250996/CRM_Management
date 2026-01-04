import mongoose from "mongoose";

// models/FollowUp.js
const followUpSchema = new mongoose.Schema({
  customer: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Customer",
    required: true,
  },

  customerName: {
    type: String,
    required: true, // 👈 REQUIRED
  },

  relatedLead: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Lead",
  },

  leadTitle: {
    type: String,
  },

  dueDate: Date,
  priority: String,
  status: String,
  notes: String,

  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
  },
}, { timestamps: true });

export default mongoose.model("FollowUp", followUpSchema);
