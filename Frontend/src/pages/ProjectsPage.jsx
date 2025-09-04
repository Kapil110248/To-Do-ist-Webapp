import React, { useState, useEffect } from "react";
import projectService from "../services/projectService";

const ProjectPage = () => {
  const [projects, setProjects] = useState([]);
  const [projectName, setProjectName] = useState("");
  const [color, setColor] = useState("#007bff");
  const [selectedProject, setSelectedProject] = useState(null);
  const [taskTitle, setTaskTitle] = useState("");
  const [taskDate, setTaskDate] = useState("");
  const [taskTime, setTaskTime] = useState("");

  // Fetch projects from backend
  const fetchProjects = async () => {
    try {
      const data = await projectService.getProjects();
      setProjects(data);
    } catch (err) {
      console.error("Error fetching projects:", err);
    }
  };

  useEffect(() => {
    fetchProjects();
  }, []);

  // Add new project
  const handleAddProject = async () => {
    if (!projectName.trim()) return;
    try {
      const newProject = await projectService.addProject({ name: projectName, color });
      setProjects([...projects, newProject]);
      setProjectName("");
      setColor("#007bff");
    } catch (err) {
      console.error("Error adding project:", err);
    }
  };

  // Delete project
  const handleDeleteProject = async (id) => {
    try {
      await projectService.deleteProject(id);
      setProjects(projects.filter((p) => p._id !== id));
      if (selectedProject?._id === id) setSelectedProject(null);
    } catch (err) {
      console.error("Error deleting project:", err);
    }
  };

  // Add task
  const handleAddTask = async () => {
    if (!taskTitle.trim()) return;
    try {
      const updatedProject = await projectService.addTask(selectedProject._id, {
        title: taskTitle,
        date: taskDate,
        time: taskTime,
      });
      setProjects(projects.map((p) => (p._id === updatedProject._id ? updatedProject : p)));
      setSelectedProject(updatedProject);
      setTaskTitle("");
      setTaskDate("");
      setTaskTime("");
    } catch (err) {
      console.error("Error adding task:", err);
    }
  };

  // Toggle task completion
  const toggleComplete = async (taskId) => {
    try {
      const updatedProject = await projectService.toggleTask(selectedProject._id, taskId);
      setProjects(projects.map((p) => (p._id === updatedProject._id ? updatedProject : p)));
      setSelectedProject(updatedProject);
    } catch (err) {
      console.error("Error toggling task:", err);
    }
  };

  return (
    <div className="container py-5">
      <div className="row g-4">
        {/* Sidebar */}
        <div className="col-md-4">
          <div className="bg-white p-4 rounded shadow-sm">
            <h5 className="mb-3">Projects</h5>
            <div className="mb-3 d-flex gap-2">
              <input
                type="text"
                className="form-control"
                placeholder="Project name"
                value={projectName}
                onChange={(e) => setProjectName(e.target.value)}
              />
              <input
                type="color"
                value={color}
                onChange={(e) => setColor(e.target.value)}
                style={{ width: "45px", height: "45px", border: "none" }}
              />
              <button className="btn btn-dark" onClick={handleAddProject}>
                +
              </button>
            </div>
            <ul className="list-group">
              {projects.map((project) => (
                <li
                  key={project._id}
                  className={`list-group-item d-flex justify-content-between align-items-center ${
                    selectedProject?._id === project._id ? "active" : ""
                  }`}
                  style={{
                    cursor: "pointer",
                    backgroundColor:
                      selectedProject?._id === project._id ? project.color : "",
                  }}
                  onClick={() => setSelectedProject(project)}
                >
                  <span>
                    <span
                      className="me-2"
                      style={{
                        display: "inline-block",
                        width: "10px",
                        height: "10px",
                        backgroundColor: project.color,
                        borderRadius: "50%",
                      }}
                    ></span>
                    {project.name}
                  </span>
                  <button
                    className="btn btn-sm btn-outline-danger"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleDeleteProject(project._id);
                    }}
                  >
                    <i className="fas fa-trash-alt"></i>
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Main Content */}
        <div className="col-md-8">
          <div className="bg-white p-4 rounded shadow-sm">
            {selectedProject ? (
              <>
                <h5 className="mb-3">{selectedProject.name} - Tasks</h5>

                {/* Add Task Form */}
                <div className="d-flex gap-2 mb-3">
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Task title"
                    value={taskTitle}
                    onChange={(e) => setTaskTitle(e.target.value)}
                  />
                  <input
                    type="date"
                    className="form-control"
                    value={taskDate}
                    onChange={(e) => setTaskDate(e.target.value)}
                  />
                  <input
                    type="time"
                    className="form-control"
                    value={taskTime}
                    onChange={(e) => setTaskTime(e.target.value)}
                  />
                  <button className="btn btn-primary" onClick={handleAddTask}>
                    Add
                  </button>
                </div>

                {/* Task List */}
                {selectedProject.tasks.length > 0 ? (
                  <div className="vstack gap-3">
                    {selectedProject.tasks.map((task) => (
                      <div
                        key={task._id}
                        className="d-flex justify-content-between align-items-center p-3 border rounded-3 shadow-sm"
                        style={{ opacity: task.completed ? 0.6 : 1 }}
                      >
                        <div>
                          <h6
                            className="mb-1"
                            style={{
                              textDecoration: task.completed ? "line-through" : "none",
                            }}
                          >
                            {task.title}
                          </h6>
                          <small className="text-muted">
                            {task.date} at {task.time}
                          </small>
                        </div>
                        <div className="d-flex align-items-center gap-2">
                          <button
                            className={`btn btn-sm ${
                              task.completed ? "btn-success" : "btn-outline-success"
                            }`}
                            onClick={() => toggleComplete(task._id)}
                          >
                            {task.completed ? (
                              <i className="fas fa-check-circle" />
                            ) : (
                              <i className="far fa-circle" />
                            )}
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-muted">No tasks in this project.</p>
                )}
              </>
            ) : (
              <p className="text-muted">Select a project to view tasks.</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectPage;
