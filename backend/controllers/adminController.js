import University from "../models/University.js";
import Company from "../models/Company.js";
import SystemActivity from "../models/SystemActivity.js";
import PlatformHealth from "../models/PlatformHealth.js";

// 📌 Dashboard Stats
export const getAdminDashboard = async (req, res) => {
  try {
    const universities = await University.countDocuments({ status: "Approved" });
    const students = await University.aggregate([{ $group: { _id: null, total: { $sum: "$studentsCount" } } }]);
    const companies = await Company.countDocuments({ status: "Verified" });

    // Example: revenue simulation
    const monthlyRevenue = 125000; // could be from transactions collection

    res.json({
      totalUniversities: universities,
      activeStudents: students[0]?.total || 0,
      partnerCompanies: companies,
      monthlyRevenue
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// 📌 Get System Activities
export const getSystemActivities = async (req, res) => {
  try {
    const activities = await SystemActivity.find().sort({ createdAt: -1 }).limit(20);
    res.json(activities);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// 📌 Get Platform Health
export const getPlatformHealth = async (req, res) => {
  try {
    const health = await PlatformHealth.findOne().sort({ lastUpdated: -1 });
    res.json(health);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// 📌 Approve University
export const approveUniversity = async (req, res) => {
  try {
    const { id } = req.params;
    const university = await University.findByIdAndUpdate(id, { status: "Approved" }, { new: true });

    await SystemActivity.create({
      type: "University Approval",
      description: `${university.name} was approved`,
      priority: "medium"
    });

    res.json({ msg: "University approved", university });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// 📌 Verify Company
export const verifyCompany = async (req, res) => {
  try {
    const { id } = req.params;
    const company = await Company.findByIdAndUpdate(id, { status: "Verified" }, { new: true });

    await SystemActivity.create({
      type: "Company Verification",
      description: `${company.name} completed verification`,
      priority: "medium"
    });

    res.json({ msg: "Company verified", company });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
