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
  const project = new Project(req.body);
  await project.save();
  res.json({ message: "Project added" });
});

module.exports = router;
