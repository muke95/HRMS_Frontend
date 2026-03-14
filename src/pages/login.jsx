import { useState } from "react";
import { Box, Button, TextField, Typography } from "@mui/material";
import { Link, useNavigate } from "react-router-dom";
import { login } from "../api/auth";

export default function Login() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", password: "" });

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.email || !form.password) return alert("Fill all fields");

    try {
      const data = await login(form.email, form.password);
      if (!data.access_token) navigate("/login");
      // localStorage.setItem("token", data.access_token);
      // localStorage.setItem("user_id",data.user_id);
      // localStorage.setItem("role", data.role);
      if (data.role === "employee") {
        return navigate("/attendance");
        } else{
          navigate("/");
        }
       // redirect after login
    } catch (err) {
      alert(err.message);
    }
  };

  return (
    <Box display="flex" height="100vh" justifyContent="center" alignItems="center">
      <Box
        width="400px"
        p="30px"
        borderRadius="8px"
        boxShadow="0 0 10px rgba(24, 55, 192, 0.1)"
        backgroundColor="#32587d"
      >
        <Typography variant="h4" mb={3} textAlign="center">Login</Typography>
        <form onSubmit={handleSubmit}>
          <TextField fullWidth label="Email" name="email" margin="normal" onChange={handleChange} />
          <TextField fullWidth label="Password" type="password" name="password" margin="normal" onChange={handleChange} />
          <Button fullWidth variant="contained" type="submit" sx={{ mt: 2 }}>Login</Button>
        </form>
        <Typography mt={2} textAlign="center">
          Don't have an account? <Link to="/signup">Signup</Link>
        </Typography>
      </Box>
    </Box>
  );
}