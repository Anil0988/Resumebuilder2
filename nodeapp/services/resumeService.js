const Resume = require("../models/resumeModel");

const saveResume = async (resumeData) => {
  const resume = new Resume(resumeData);
  return await resume.save();
};

const getAllResumes = async () => {
  return await Resume.find();
};

const getResumeById = async (id) => {
  return await Resume.findById(id);
};

const deleteResume = async (id) => {
  return await Resume.findByIdAndDelete(id);
};

module.exports = {
  saveResume,
  getAllResumes,
  getResumeById,
  deleteResume,
};
