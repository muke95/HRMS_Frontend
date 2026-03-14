import axios from "axios";

// Create a base axios instance
const LoginAPI = axios.create({
  baseURL: "https://hrms-backend-47qq.onrender.com", // your backend base URL
  headers: {
    "Content-Type": "application/x-www-form-urlencoded", // form-data
  },
});

const API = axios.create({
  baseURL: "https://hrms-backend-47qq.onrender.com", // your backend base URL
  headers: {
    "Content-Type": "application/json", // json-data
  },
});
// Login function using form-data
export const login = async (email, password) => {
  try {
   
    // Prepare form-data string
    const formData = new URLSearchParams();
    formData.append("username", email);
    formData.append("password", password);
     
    const response = await LoginAPI.post("/auth/login", formData);
    localStorage.setItem("token", response.data.access_token);
    localStorage.setItem("user_id",response.data.user_id);
    localStorage.setItem("role", response.data.role);
    console.log("Attempting login with:", { response: response.data }); // Debug log
    return response.data; // usually contains { access_token: "..." }
  } catch (error) {
    const message =
      error.response?.data?.detail || "Login failed. Please try again.";
    throw new Error(message);
  }
};

export const signup = async (name, email, password) => {
  try {
    const response = await API.post("/auth/register", { name, email, password });
    return response.data; // usually contains user info or success message
  } catch (error) {
    const message =
      error.response?.data?.detail || "Signup failed. Please try again.";
    throw new Error(message);
  }
};