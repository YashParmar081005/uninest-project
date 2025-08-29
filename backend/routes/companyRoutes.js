import express from "express";
import {
  getCompanyDashboard,
  createDrive,
  getActiveDrives,
  getMatchedCandidates,
  shortlistCandidate,
  hireCandidate
} from "../controllers/companyController.js";

import { protect } from "../middleware/authMiddleware.js";

const router = express.Router();

// Dashboard
router.get("/dashboard", protect, getCompanyDashboard);

// Recruitment Drives
router.post("/drive", protect, createDrive);
router.get("/drives", protect, getActiveDrives);

// AI-Matched Candidates
router.get("/candidates", protect, getMatchedCandidates);

// Shortlist & Hire
router.post("/shortlist", protect, shortlistCandidate);
router.post("/hire", protect, hireCandidate);

export default router;
