import mongoose from "mongoose";

const leadSchema = new mongoose.Schema(
  {
    // 🔑 OWNER (IMPORTANT)
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    name: {
      type: String,
      required: true,
    },

    phone: String,
    email: String,
    company: String,

    status: {
      type: String,
      enum: ["New", "Contacted", "Qualified", "Disqualified"],
      default: "New",
    },

    source: String,

    assignedTo: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },

    notes: String,
  },
  { timestamps: true }
);

export default mongoose.model("Lead", leadSchema);
