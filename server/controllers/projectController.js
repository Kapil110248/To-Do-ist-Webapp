const Project = require("../models/Project.js");

// Get all projects
const getProjects = async (req, res) => {
  try {
    const projects = await Project.find();
    res.json(projects);
  } catch (err) {
    res.status(500).json({ message: "Error fetching projects" });
  }
};

// Create project
const createProject = async (req, res) => {
  const { name, color } = req.body;
  try {
    const project = await Project.create({ name, color });
    res.status(201).json(project);
  } catch (err) {
    res.status(500).json({ message: "Error creating project" });
  }
};

// Add task
const addTask = async (req, res) => {
  const { title, date, time } = req.body;
  try {
    const project = await Project.findById(req.params.id);
    if (!project) return res.status(404).json({ message: "Project not found" });

    const newTask = { title, date, time };
    project.tasks.push(newTask);
    await project.save();

    res.json(project);
  } catch (err) {
    res.status(500).json({ message: "Error adding task" });
  }
};

// Toggle task
const toggleTask = async (req, res) => {
  try {
    const project = await Project.findById(req.params.id);
    if (!project) return res.status(404).json({ message: "Project not found" });

    const task = project.tasks.id(req.params.taskId);
    if (!task) return res.status(404).json({ message: "Task not found" });

    task.completed = !task.completed;
    await project.save();

    res.json(project);
  } catch (err) {
    res.status(500).json({ message: "Error updating task" });
  }
};

// Delete project
const deleteProject = async (req, res) => {
  try {
    const project = await Project.findById(req.params.id);
    if (!project) return res.status(404).json({ message: "Project not found" });

    await project.deleteOne();
    res.json({ message: "Project deleted" });
  } catch (err) {
    res.status(500).json({ message: "Error deleting project" });
  }
};

module.exports = { getProjects, createProject, addTask, toggleTask, deleteProject };
