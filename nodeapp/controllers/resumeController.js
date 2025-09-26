const resumeService = require("../services/resumeService");
const { generatePDF } = require("../utils/pdfGenerator");

const saveResume = async (req, res) => {
  try {
    const resume = await resumeService.saveResume(req.body);
    res.status(201).json(resume);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const getAllResumes = async (req, res) => {
  try {
    const resumes = await resumeService.getAllResumes();
    res.status(200).json(resumes);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const getResumeById = async (req, res) => {
  try {
    const resume = await resumeService.getResumeById(req.params.id);
    if (!resume) {
      return res.status(404).json({ message: "Resume not found" });
    }
    res.status(200).json(resume);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const deleteResume = async (req, res) => {
  try {
    await resumeService.deleteResume(req.params.id);
    res.status(204).send();
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

const downloadPDF = async (req, res) => {
  try {
    const resume = await resumeService.getResumeById(req.params.id);
    if (!resume) {
      return res.status(404).json({ message: "Resume not found" });
    }
    const pdfBuffer = await generatePDF(resume);
    res.setHeader("Content-Type", "application/pdf");
    res.setHeader("Content-Disposition", "attachment; filename=resume.pdf");
    res.send(pdfBuffer);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

module.exports = {
  saveResume,
  getAllResumes,
  getResumeById,
  deleteResume,
  downloadPDF,
};
