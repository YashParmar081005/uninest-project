import Company from "../../models/Company.js";
import Drive from "../../models/PlacementDrive.js";
import Application from "../../models/Application.js";
import Student from "../../models/Student.js";

// 📌 Get Company Dashboard
export const getCompanyDashboard = async (req, res) => {
  try {
    const companyId = req.user.id;
    const drives = await Drive.find({ companyId });
    const applications = await Application.find({ driveId: { $in: drives.map(d => d._id) } });

    const shortlisted = applications.filter(a => a.status === "Shortlisted").length;
    const hired = applications.filter(a => a.status === "Hired").length;

    res.json({
      activeDrives: drives.length,
      totalApplications: applications.length,
      shortlisted,
      hired
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// 📌 Create Drive
export const createDrive = async (req, res) => {
  try {
    const drive = new Drive({ ...req.body, companyId: req.user.id });
    await drive.save();

    await Company.findByIdAndUpdate(req.user.id, { $push: { drives: drive._id } });
    res.json({ msg: "Drive created successfully", drive });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// 📌 Get Active Drives with Applications
export const getActiveDrives = async (req, res) => {
  try {
    const drives = await Drive.find({ companyId: req.user.id }).populate("applications");
    res.json(drives);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// 📌 AI-Matched Candidates (basic example: match skills & CGPA)
export const getMatchedCandidates = async (req, res) => {
  try {
    const { requiredSkills, minCGPA } = req.query;
    const skillsArray = requiredSkills ? requiredSkills.split(",") : [];

    const candidates = await Student.find({
      skills: { $in: skillsArray },
      "academicDetails.cgpa": { $gte: minCGPA || 7 }
    }).select("personalInfo academicDetails skills projects");

    res.json(candidates);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// 📌 Shortlist Candidate
export const shortlistCandidate = async (req, res) => {
  try {
    const { applicationId } = req.body;
    const application = await Application.findByIdAndUpdate(
      applicationId,
      { status: "Shortlisted" },
      { new: true }
    );
    res.json({ msg: "Candidate shortlisted", application });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// 📌 Hire Candidate
export const hireCandidate = async (req, res) => {
  try {
    const { applicationId } = req.body;
    const application = await Application.findByIdAndUpdate(
      applicationId,
      { status: "Hired" },
      { new: true }
    );
    res.json({ msg: "Candidate hired", application });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
