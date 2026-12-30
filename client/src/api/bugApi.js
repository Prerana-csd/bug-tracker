import axios from "axios";

// Read the API URL from Vite environment variables (with a local fallback)
const API_URL =
  import.meta.env.VITE_API_URL || "http://localhost:5000/api/bugs";

// Create a shared axios instance for all bug API requests
const api = axios.create({
  baseURL: API_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

// Fetch all bugs, optionally filtered by status and priority
export const getBugs = async (filters = {}) => {
  const params = {};
  if (filters.status) params.status = filters.status;
  if (filters.priority) params.priority = filters.priority;

  const response = await api.get("/", { params });
  return response.data;
};

// Fetch a single bug by its ID
export const getBugById = async (id) => {
  const response = await api.get(`/${id}`);
  return response.data;
};

// Create a new bug
export const createBug = async (bugData) => {
  const response = await api.post("/", bugData);
  return response.data;
};

// Update an existing bug by its ID
export const updateBug = async (id, bugData) => {
  const response = await api.put(`/${id}`, bugData);
  return response.data;
};

// Delete a bug by its ID
export const deleteBug = async (id) => {
  const response = await api.delete(`/${id}`);
  return response.data;
};
