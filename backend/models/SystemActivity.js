// backend/models/SystemActivity.js
import mongoose from "mongoose";

const systemActivitySchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User", // reference to user who performed action
      required: true,
    },
    action: {
      type: String,
      required: true, // e.g. "login", "created company", "deleted student"
    },
    details: {
      type: String,
    },
    ipAddress: {
      type: String,
    },
  },
  { timestamps: true }
);

const SystemActivity = mongoose.model("SystemActivity", systemActivitySchema);
export default SystemActivity;
