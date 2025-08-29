// import mongoose from "mongoose";

// const driveSchema = new mongoose.Schema(
//   {
//     company: {
//       type: mongoose.Schema.Types.ObjectId,
//       ref: "Company",
//       required: true,
//     },
//     title: {
//       type: String,
//       required: true,
//     },
//     description: {
//       type: String,
//       required: true,
//     },
//     date: {
//       type: Date,
//       required: true,
//     },
//     location: {
//       type: String,
//       required: true,
//     },
//     students: [
//       {
//         type: mongoose.Schema.Types.ObjectId,
//         ref: "Student",
//       },
//     ],
//   },
//   { timestamps: true }
// );

// const Drive = mongoose.model("Drive", driveSchema);

// export default Drive;
import mongoose from "mongoose";

const driveSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    description: { type: String },
    company: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Company",
      required: true,
    },
    location: { type: String },
    eligibility: { type: String }, // e.g. "CSE, IT, > 7.0 CGPA"
    date: { type: Date, required: true },
    studentsApplied: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Student",
      },
    ],
    selectedStudents: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Student",
      },
    ],
  },
  { timestamps: true }
);

const Drive = mongoose.model("Drive", driveSchema);
export default Drive;
