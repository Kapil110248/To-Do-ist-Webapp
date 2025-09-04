import axios from "axios";

const API_URL = "http://localhost:5000/api/projects"; // ✅ port 5000

export const getProjects = async () => {
  const { data } = await axios.get(API_URL);
  return data;
};

export const addProject = async (project) => {
  const { data } = await axios.post(API_URL, project);
  return data;
};

export const addTask = async (projectId, task) => {
  const { data } = await axios.post(`${API_URL}/${projectId}/tasks`, task);
  return data;
};

export const toggleTask = async (projectId, taskId) => {
  const { data } = await axios.patch(`${API_URL}/${projectId}/tasks/${taskId}`);
  return data;
};

export const deleteProject = async (projectId) => {
  const { data } = await axios.delete(`${API_URL}/${projectId}`);
  return data;
};

export default { getProjects, addProject, addTask, toggleTask, deleteProject };
