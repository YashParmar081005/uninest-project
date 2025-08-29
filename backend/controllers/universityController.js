import Student from "../models/Student.js";
import Company from "../models/Company.js";
import PlacementDrive from "../models/PlacementDrive.js";

// 📊 Dashboard stats
export const getDashboardStats = async (req, res) => {
  try {
    const totalStudents = await Student.countDocuments();
    const activeDrives = await PlacementDrive.countDocuments({ status: "Active" });
    const partnerCompanies = await Company.countDocuments({ verified: true });

    // Example placement rate = (verified students / total students) * 100
    const verifiedStudents = await Student.countDocuments({ verified: true });
    const placementRate = totalStudents > 0 ? Math.round((verifiedStudents / totalStudents) * 100) : 0;

    res.json({
      totalStudents,
      activeDrives,
      partnerCompanies,
      placementRate
    });
  } catch (error) {
    res.status(500).json({ message: "Error fetching dashboard stats", error });
  }
};

// 📌 Recent Placement Drives
export const getRecentDrives = async (req, res) => {
  try {
    const drives = await PlacementDrive.find()
      .populate("company", "name")
      .sort({ createdAt: -1 })
      .limit(5);
    res.json(drives);
  } catch (error) {
    res.status(500).json({ message: "Error fetching drives", error });
  }
};

// 🟡 Pending Requests (student + company)
export const getPendingRequests = async (req, res) => {
  try {
    const pendingStudents = await Student.find({ verified: false }).limit(5);
    const pendingCompanies = await Company.find({ verified: false }).limit(5);
    res.json({ students: pendingStudents, companies: pendingCompanies });
  } catch (error) {
    res.status(500).json({ message: "Error fetching requests", error });
  }
};

// ✅ Approve Student
export const approveStudent = async (req, res) => {
  try {
    const student = await Student.findByIdAndUpdate(req.params.id, { verified: true }, { new: true });
    res.json(student);
  } catch (error) {
    res.status(500).json({ message: "Error approving student", error });
  }
};

// ✅ Approve Company
export const approveCompany = async (req, res) => {
  try {
    const company = await Company.findByIdAndUpdate(req.params.id, { verified: true }, { new: true });
    res.json(company);
  } catch (error) {
    res.status(500).json({ message: "Error approving company", error });
  }
};
