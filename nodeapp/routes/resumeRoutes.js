const express = require("express");
const resumeController = require("../controllers/resumeController");

const router = express.Router();

router.post("/", resumeController.saveResume);
router.get("/", resumeController.getAllResumes);
router.get("/:id", resumeController.getResumeById);
router.delete("/:id", resumeController.deleteResume);
router.get("/:id/pdf", resumeController.downloadPDF);

module.exports = router;
