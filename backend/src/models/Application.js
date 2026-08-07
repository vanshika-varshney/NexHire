const mongoose = require("mongoose");

const applicationSchema = new mongoose.Schema(
  {
    applicant: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    job: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Job",
      required: true,
    },

    resume: {
      type: String,
      default: "",
    },

    status: {
      type: String,
      enum: ["Applied", "Shortlisted", "Rejected", "Accepted"],
      default: "Applied",
    },
  },
  {
    timestamps: true,
  }
);

applicationSchema.index(
  { applicant: 1, job: 1 },
  { unique: true }
);

module.exports = mongoose.model(
  "Application",
  applicationSchema
);