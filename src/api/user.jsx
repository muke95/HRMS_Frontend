import axios from "axios";

const API = axios.create({
  baseURL: "https://hrms-backend-47qq.onrender.com",
});

// attach token automatically
API.interceptors.request.use((req) => {
  const token = localStorage.getItem("token");

  if (token) {
    req.headers.Authorization = `Bearer ${token}`;
  }

  return req;
});

// get all users
export const getUsers = async () => {
  const response = await API.get("/users/");
  return response.data;
};

export const deleteUserApi = async (id) => {
  const response = await API.delete(`/users/${id}`);
  return response.data;
};

export const updateUserApi = async (id, data) => {
  const res = await API.put(`/users/${id}`, data);
  return res.data;
};

export const getProfile = async () => {
  const res = await API.get("/users/me");
  return res.data;
};