import express from "express";
import {
  getAdminDashboard,
  getSystemActivities,
  getPlatformHealth,
  approveUniversity,
  verifyCompany
} from "../controllers/adminController.js";

import { protectAdmin } from "../middleware/authMiddleware.js";

const router = express.Router();

// Dashboard
router.get("/dashboard", protectAdmin, getAdminDashboard);

// Activities & Health
router.get("/activities", protectAdmin, getSystemActivities);
router.get("/health", protectAdmin, getPlatformHealth);

// Approvals
router.put("/university/:id/approve", protectAdmin, approveUniversity);
router.put("/company/:id/verify", protectAdmin, verifyCompany);

export default router;
