import mongoose from "mongoose";

const dealSchema = new mongoose.Schema(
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

    customer: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Customer",
      required: true,
    },

    value: {
      type: Number,
      default: 0,
    },

    stage: {
      type: String,
      enum: ["Lead", "Qualified", "Negotiation", "Closed Won", "Closed Lost"],
      default: "Lead",
    },

    probability: {
      type: Number,
      default: 0,
    },
assignedTo: {
  type: mongoose.Schema.Types.ObjectId,
  ref: "User",
}
,
    expectedClosing: {
      type: Date,
    },

    notes: String,
  },
  { timestamps: true }
);

export default mongoose.model("Deal", dealSchema);
