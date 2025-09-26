const express = require("express");
const mongoose = require("mongoose");
const resumeRoutes = require("./routes/resumeRoutes");
const cors = require("cors");

const app = express();
const PORT = process.env.PORT || 5001;

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use("/api/resumes", resumeRoutes);

// MongoDB Connection (only if not in test environment)
if (process.env.NODE_ENV !== 'test') {
  mongoose
    .connect("mongodb://localhost:27017/resumeDB", {
      useNewUrlParser: true,
      useUnifiedTopology: true,
      useCreateIndex: true,
      useFindAndModify: false
    })
    .then(() => {
      console.log("Connected to MongoDB");
    })
    .catch((error) => {
      console.error("Error connecting to MongoDB:", error);
    });

  // Start Server
  app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
  });
}

module.exports = app;
