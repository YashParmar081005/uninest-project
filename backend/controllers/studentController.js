import Student from "../../models/Student.js";

// 📌 Get student dashboard data
export const getStudentDashboard = async (req, res) => {
  try {
    const student = await Student.findOne({ userId: req.user.id });
    if (!student) return res.status(404).json({ msg: "Student not found" });

    res.json(student);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// 📌 Update Profile Sections (Personal Info, Skills, Projects, Achievements, Experience)
export const updateProfile = async (req, res) => {
  try {
    const student = await Student.findOneAndUpdate(
      { userId: req.user.id },
      { $set: req.body },
      { new: true }
    );
    res.json(student);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// 📌 Apply for a Company Drive
export const applyDrive = async (req, res) => {
  try {
    const student = await Student.findOne({ userId: req.user.id });
    student.applications.push(req.body);
    await student.save();
    res.json({ msg: "Applied successfully", applications: student.applications });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// 📌 Notifications
export const getNotifications = async (req, res) => {
  try {
    const student = await Student.findOne({ userId: req.user.id }).select("notifications");
    res.json(student.notifications);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// 📌 Resume Upload
export const uploadResume = async (req, res) => {
  try {
    const student = await Student.findOneAndUpdate(
      { userId: req.user.id },
      { resume: { url: req.file.path, lastUpdated: new Date() } },
      { new: true }
    );
    res.json({ msg: "Resume uploaded successfully", resume: student.resume });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
