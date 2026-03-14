import { useState } from "react";
import { Box, Button, TextField, Typography } from "@mui/material";
import { Link, useNavigate } from "react-router-dom";
import { signup } from "../api/auth";
export default function Signup() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
  e.preventDefault();

  if (!form.name || !form.email || !form.password) {
    return alert("Please fill all fields");
  }

  try {
    const data = await signup(form.name, form.email, form.password);
    localStorage.setItem("role", data.role);
    
    if (data.role === "employee") {
      return navigate("/attendance");
    }else{ navigate("/login");}
    // redirect to login after signup
  } catch (err) {
    alert(err.message);
  }
};

  return (
    <Box
      display="flex"
      height="100vh"
      justifyContent="center"
      alignItems="center"
    >
      <Box
        width="400px"
        p="30px"
        borderRadius="8px"
        boxShadow="0 0 10px rgba(0,0,0,0.1)"
        backgroundColor="#32587d"
      >
        <Typography variant="h4" mb={3} textAlign="center">
          Signup
        </Typography>

        <form onSubmit={handleSubmit}>
          <TextField
            fullWidth
            label="Name"
            name="name"
            margin="normal"
            onChange={handleChange}
          />

          <TextField
            fullWidth
            label="Email"
            name="email"
            margin="normal"
            onChange={handleChange}
          />

          <TextField
            fullWidth
            label="Password"
            type="password"
            name="password"
            margin="normal"
            onChange={handleChange}
          />

          <Button
            fullWidth
            variant="contained"
            type="submit"
            sx={{ mt: 2 }}
          >
            Signup
          </Button>
        </form>

        <Typography mt={2} textAlign="center">
          Already have an account? <Link to="/login">Login</Link>
        </Typography>
      </Box>
    </Box>
  );
}