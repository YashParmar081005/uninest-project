// import mongoose from "mongoose";

// const universitySchema = new mongoose.Schema({
//   name: { type: String, required: true },
//   email: { type: String, required: true, unique: true },
//   password: { type: String, required: true },
//   students: [{ type: mongoose.Schema.Types.ObjectId, ref: "Student" }],
//   companies: [{ type: mongoose.Schema.Types.ObjectId, ref: "Company" }]
// }, { timestamps: true });

// export default mongoose.model("University", universitySchema);
import mongoose from "mongoose";

const universitySchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    email: { type: String, unique: true, required: true },
    password: { type: String, required: true },
    location: { type: String, required: true },
    departments: [String], // e.g. ["CSE", "ECE", "MECH"]
    students: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Student",
      },
    ],
    admins: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Admin",
      },
    ],
  },
  { timestamps: true }
);

const University = mongoose.model("University", universitySchema);
export default University;
