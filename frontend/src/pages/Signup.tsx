import React, { useState } from "react";
import { TextField, Button, Box, Container, MenuItem } from "@mui/material";
import API from "../api";
import { useNavigate } from "react-router-dom";

interface SignupForm {
  name: string;
  email: string;
  password: string;
  role: "student" | "teacher" | "admin";
  age: string;
}

function Signup() {
  const navigate = useNavigate();
  const [form, setForm] = useState<SignupForm>({
    name: "",
    email: "",
    password: "",
    role: "student",
    age: "",
  });

  const handleSignup = async () => {
    try {
      await API.post("/auth/signup", form);
      alert("Signup successful!");
      navigate("/login");
    } catch (err) {
      alert("Signup failed!");
    }
  };

  const handleGoogleLogin = () => {
    window.location.href = "http://localhost:3000/auth/google/callback";
  };

  return (
    <Container
      maxWidth={false}
      sx={{
        bgcolor: "#797979",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <Box
        sx={{
          width: 400,
          borderRadius: 2,
          bgcolor: "white",
          p: 3,
          mt: 4,
          mb: 4,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          boxShadow: 5,
        }}
      >
        <h2>Signup</h2>
        <TextField
          label="Name"
          fullWidth
          margin="normal"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />
        <TextField
          label="Email"
          fullWidth
          margin="normal"
          value={form.email}
          onChange={(e) => setForm({ ...form, email: e.target.value })}
        />
        <TextField
          type="password"
          label="Password"
          fullWidth
          margin="normal"
          value={form.password}
          onChange={(e) => setForm({ ...form, password: e.target.value })}
        />
        <TextField
          label="Age"
          fullWidth
          margin="normal"
          value={form.age}
          onChange={(e) => setForm({ ...form, age: e.target.value })}
        />
        <TextField
          select
          label="Role"
          fullWidth
          margin="normal"
          value={form.role}
          onChange={(e) => setForm({ ...form, role: e.target.value as SignupForm["role"] })}
        >
          <MenuItem value="student">Student</MenuItem>
          <MenuItem value="teacher">Teacher</MenuItem>
          <MenuItem value="admin">Admin</MenuItem>
        </TextField>

        <Button variant="contained" onClick={handleSignup} sx={{ mt: 2, px: 7 }}>
          Signup
        </Button>
        <p>OR</p>
        <Button
          variant="contained"
          color="error"
          onClick={handleGoogleLogin}
          sx={{ textTransform: "none" }}
        >
          Continue with Google
        </Button>

        <p style={{ marginTop: "1rem" }}>
          Already have an account?<Button href="/login">Login</Button>
        </p>
      </Box>
    </Container>
  );
}

export default Signup;
