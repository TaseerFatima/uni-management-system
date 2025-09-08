import React, { useState } from "react";
import { TextField, Button, Container, Box } from "@mui/material";
import API from "../api";

interface LoginResponse {
  token: string;
  user: {
    _id: string;
    name: string;
    email: string;
    role: "student" | "teacher" | "admin";
    age?: number;
  };
}

function Login() {
  const [email, setEmail] = useState<string>("");
  const [password, setPassword] = useState<string>("");

  const handleLogin = async () => {
    try {
      const res = await API.post<LoginResponse>("/auth/login", { email, password });
      localStorage.setItem("token", res.data.token);
      localStorage.setItem("role", res.data.user.role);
      localStorage.setItem("user", JSON.stringify(res.data.user));
      alert("Login successful!");

      if (res.data.user.role === "student") window.location.href = "/student";
      else if (res.data.user.role === "teacher") window.location.href = "/teacher";
      else window.location.href = "/admin";
    } catch (err) {
      alert("Login failed!");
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
        height: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <Box
        sx={{
          width: 400,
          minHeight: 200,
          borderRadius: 1,
          bgcolor: "white",
          p: 3,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          boxShadow: 3,
        }}
      >
        <h2>Login</h2>
        <TextField
          label="Email"
          fullWidth
          margin="normal"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <TextField
          type="password"
          fullWidth
          label="Password"
          margin="normal"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <Button variant="contained" onClick={handleLogin} sx={{ mt: 2, px: 7 }}>
          Login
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
          Create an account <Button href="/signup">signup</Button>
        </p>
      </Box>
    </Container>
  );
}

export default Login;