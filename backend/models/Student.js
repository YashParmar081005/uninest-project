import mongoose from "mongoose";

const applicationSchema = new mongoose.Schema({
  company: { type: String, required: true },
  role: { type: String, required: true },
  status: { type: String, enum: ["Applied", "Under Review", "Shortlisted", "Rejected"], default: "Applied" },
  appliedOn: { type: Date, default: Date.now },
  nextRound: { type: String }
});

const studentSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  personalInfo: {
    name: String,
    email: String,
    phone: String,
    dob: Date,
  },
  academicDetails: {
    university: String,
    course: String,
    cgpa: Number,
    yearOfPassing: Number
  },
  skills: [String],
  projects: [{ title: String, description: String, link: String }],
  achievements: [String],
  experience: [{ company: String, role: String, duration: String }],
  applications: [applicationSchema],
  notifications: [
    {
      type: { type: String },
      message: String,
      createdAt: { type: Date, default: Date.now }
    }
  ],
  resume: {
    url: String,
    lastUpdated: { type: Date, default: Date.now }
  },
  profileCompletion: { type: Number, default: 0 }
});

export default mongoose.model("Student", studentSchema);
