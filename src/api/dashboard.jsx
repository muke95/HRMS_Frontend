import axios from "axios";

const API = axios.create({
  baseURL: "https://hrms-backend-47qq.onrender.com",
});


API.interceptors.request.use((req) => {
  const token = localStorage.getItem("token");

  if (token) {
    req.headers.Authorization = `Bearer ${token}`;
  }

  return req;
});
// Dashboard Stats
export const getDashboardStats = async () => {
  const res = await API.get("/dashboard/stats");
  return res.data;
};

// Attendance Graph
export const getAttendanceGraph = async () => {
  const res = await API.get("/dashboard/attendance-graph");
  return res.data;
};