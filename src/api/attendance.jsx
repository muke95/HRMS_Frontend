import axios from "axios";

const API = axios.create({
  baseURL: "https://hrms-backend-47qq.onrender.com",
});

// Attach token automatically
API.interceptors.request.use((req) => {
  const token = localStorage.getItem("token");

  if (token) {
    req.headers.Authorization = `Bearer ${token}`;
  }

  return req;
});


// ==========================
// CHECK IN
// ==========================
export const checkIn = async (userId) => {
  const res = await API.post("/attendance/check-in", {
    user_id: userId,
  });

  return res.data;
};


// ==========================
// CHECK OUT
// ==========================
export const checkOut = async (attendanceId) => {
  const res = await API.put(`/attendance/check-out/${attendanceId}`);

  return res.data;
};


export const getUserAttendance = async (userId) => {
  const res = await API.get(`/attendance/user/${userId}`);
  return res.data;
};