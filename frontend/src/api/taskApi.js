import axios from "axios";

const API_URL = "http://localhost:5000/api/tasks";

// Get all tasks
export const getTasks = () => axios.get(API_URL);

// Create task
export const createTask = (task) => axios.post(API_URL, task);

// Update task
export const updateTask = (id, data) => axios.put(`${API_URL}/${id}`, data);

// Delete task
export const deleteTask = (id) => axios.delete(`${API_URL}/${id}`);
