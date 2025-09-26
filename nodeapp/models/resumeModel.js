const mongoose = require("mongoose");

const resumeSchema = new mongoose.Schema({
  fullName: { type: String, required: true },
  email: { type: String, required: true },
  phone: { type: String, required: true },
  summary: { type: String },
  skills: { type: [String] },
  education: { type: [String] },
  experience: { type: [String] },
});

module.exports = mongoose.model("Resume", resumeSchema);
