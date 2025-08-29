import mongoose from "mongoose";

const platformHealthSchema = new mongoose.Schema({
  status: {
    type: String,
    enum: ["healthy", "degraded", "down"],
    default: "healthy",
  },
  uptime: {
    type: Number, // in seconds or minutes
    default: 0,
  },
  checkedAt: {
    type: Date,
    default: Date.now,
  },
});

const PlatformHealth = mongoose.model("PlatformHealth", platformHealthSchema);
export default PlatformHealth;
