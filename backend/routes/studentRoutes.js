// routes/studentRoutes.js
import express from "express";
import {
  getStudentDashboard,
  updateProfile,
  applyDrive,
  getNotifications,
  uploadResume,
} from "../controllers/studentController.js";
import { protect } from "../middleware/authMiddleware.js";
import multer from "multer";

const router = express.Router();

// Multer config
const upload = multer({ dest: "uploads/resumes/" });

// Dashboard
router.get("/dashboard", protect, getStudentDashboard);

// Profile Update
router.put("/profile", protect, updateProfile);

// Apply Drive
router.post("/apply", protect, applyDrive);

// Notifications
router.get("/notifications", protect, getNotifications);

// Resume Upload
router.post("/resume", protect, upload.single("resume"), uploadResume);

export default router;   // ✅ ESM style
