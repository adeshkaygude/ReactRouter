import React, { useState } from "react";

import Button from "@mui/material/Button";
import Container from "@mui/material/Container";
import Paper from "@mui/material/Paper";
import Stack from "@mui/material/Stack";
import TextField from "@mui/material/TextField";

import { useNavigate } from "react-router";

const Login = ({ setIsAuth }) => {
  const navigate = useNavigate();

  const [user, setUser] = useState({
    userName: "",
    password: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    setUser((prevUser) => ({
      ...prevUser,
      [name]: value,
    }));
  };

  const handleLogin = () => {
    if (user.userName === "abc" && user.password === "abcd123") {
      setIsAuth(true);
      navigate("/dashboard", { replace: true });
    } else {
      alert("Invalid username or password");
    }
  };

  return (
    <Container maxWidth="sm">
      <Paper sx={{ padding: 3, marginTop: 5 }}>
        <h3>Login Component</h3>

        <Stack spacing={3}>
          <TextField
            fullWidth
            label="Username"
            variant="outlined"
            name="userName"
            value={user.userName}
            onChange={handleChange}
          />

          <TextField
            fullWidth
            label="Password"
            type="password"
            variant="outlined"
            name="password"
            value={user.password}
            onChange={handleChange}
          />

          <Button onClick={handleLogin} variant="contained">
            Login
          </Button>
        </Stack>
      </Paper>
    </Container>
  );
};

export default Login;
