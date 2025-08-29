// import mongoose from "mongoose";

// const companySchema = new mongoose.Schema({
//   name: String,
//   email: { type: String, unique: true },
//   verified: { type: Boolean, default: false },
//   drives: [{ type: mongoose.Schema.Types.ObjectId, ref: "PlacementDrive" }]
// }, { timestamps: true });

// export default mongoose.model("Company", companySchema);
import mongoose from "mongoose";

const companySchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    email: { type: String, unique: true, required: true },
    password: { type: String, required: true },
    description: { type: String },
    location: { type: String },
    website: { type: String },
    jobsPosted: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Drive",
      },
    ],
  },
  { timestamps: true }
);

const Company = mongoose.model("Company", companySchema);
export default Company;
