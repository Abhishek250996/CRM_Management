import mongoose from "mongoose";

const customerSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },
    email: String,
    phone: String,
    company: String,
    status: {
      type: String,
      enum: ["Active", "Inactive", "Prospect"],
      default: "Prospect",
    },
    source: String,
    notes: String,
  },
  { timestamps: true }
);

export default mongoose.model("Customer", customerSchema);
