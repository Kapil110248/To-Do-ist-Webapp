const express = require("express");
const {
  getProjects,
  createProject,
  addTask,
  toggleTask,
  deleteProject,
} = require("../controllers/projectController.js");

const router = express.Router();

router.get("/", getProjects);
router.post("/", createProject);
router.delete("/:id", deleteProject);

router.post("/:id/tasks", addTask);
router.patch("/:id/tasks/:taskId", toggleTask);

module.exports = router;
