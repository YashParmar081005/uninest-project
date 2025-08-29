import express from "express";
import {
  getDashboardStats,
  getRecentDrives,
  getPendingRequests,
  approveStudent,
  approveCompany
} from "../controllers/universityController.js";

const router = express.Router();

// Dashboard
router.get("/dashboard/stats", getDashboardStats);
router.get("/dashboard/drives", getRecentDrives);
router.get("/dashboard/requests", getPendingRequests);

// Approvals
router.put("/students/approve/:id", approveStudent);
router.put("/companies/approve/:id", approveCompany);

export default router;
