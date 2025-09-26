const PDFDocument = require("pdfkit");

const generatePDF = (resume) => {
  return new Promise((resolve, reject) => {
    try {
      const doc = new PDFDocument();
      const buffers = [];

      doc.on("data", (chunk) => buffers.push(chunk));
      doc.on("end", () => resolve(Buffer.concat(buffers)));

      // Add content to the PDF
      doc.fontSize(20).text(resume.fullName, { align: "center" });
      doc.moveDown();
      doc.fontSize(14).text(`Email: ${resume.email}`);
      doc.text(`Phone: ${resume.phone}`);
      doc.moveDown();
      doc.text("Summary:");
      doc.text(resume.summary || "N/A");
      doc.moveDown();

      doc.text("Skills:");
      (resume.skills || []).forEach((skill) => doc.text(`- ${skill}`));
      doc.moveDown();

      doc.text("Education:");
      (resume.education || []).forEach((edu) => doc.text(`- ${edu}`));
      doc.moveDown();

      doc.text("Experience:");
      (resume.experience || []).forEach((exp) => doc.text(`- ${exp}`));

      doc.end();
    } catch (error) {
      reject(error);
    }
  });
};

module.exports = { generatePDF };
