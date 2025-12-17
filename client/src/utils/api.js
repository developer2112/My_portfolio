import axios from 'axios';

const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:5000';

export const fetchProjects = async () => {
  const res = await axios.get(`${API_BASE}/api/projects`);
  return res.data;
};

export const sendContact = async (data) => {
  const res = await axios.post(`${API_BASE}/api/contact`, data);
  return res.data;
};
