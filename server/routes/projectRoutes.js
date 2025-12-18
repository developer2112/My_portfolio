const express = require("express");
const Project = require("../models/project");

const router = express.Router();

// GET all projects
router.get("/", async (req, res) => {
  const projects = await Project.find();
  res.json(projects);
});

// POST a project
router.post("/", async (req, res) => {
  try {
    const project = new Project(req.body);
    await project.save();
    res.json({ message: "Project added" });
  } catch (error) {
    console.error("Error saving project:", error);
    res.status(500).json({ error: "Failed to save project", details: error.message });
  }
});

module.exports = router;
