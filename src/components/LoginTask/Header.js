import React from "react";

import Container from "@mui/material/Container";
import IconButton from "@mui/material/IconButton";
import Paper from "@mui/material/Paper";
import Stack from "@mui/material/Stack";

import LogoutIcon from "@mui/icons-material/Logout";

import { NavLink, useNavigate } from "react-router";

const AppLink = ({ children, ...props }) => (
  <NavLink
    style={({ isActive }) => ({
      color: isActive ? "#ccc" : "#fff",
      textDecoration: "none",
      fontWeight: isActive ? "bold" : "normal",
    })}
    {...props}
  >
    {children}
  </NavLink>
);

const Header = ({ isAuth, setIsAuth }) => {
  const navigate = useNavigate();

  const handleLogout = () => {
    setIsAuth(false);
    navigate("/login", { replace: true });
  };

  return (
    <Container component="header" maxWidth="xl">
      <Paper sx={{ bgcolor: "primary.main", padding: 2 }}>
        <Stack
          direction="row"
          sx={{ justifyContent: "space-between", alignItems: "center" }}
        >
          <figure>
            <img
              src="https://img.magnific.com/premium-photo/3d-cartoon-avatar-man-minimal-3d-character-avatar-profile_652053-2078.jpg?semt=ais_hybrid&w=740&q=80"
              alt="Profile avatar"
              style={{ width: 80, height: 80, borderRadius: "50%" }}
            />
          </figure>

          <Stack direction="row" spacing={3}>
            <AppLink to="/">Home</AppLink>

            {!isAuth && <AppLink to="/login">Login</AppLink>}

            <AppLink to="/contact">Contact</AppLink>
          </Stack>

          {isAuth && (
            <Stack direction="row" spacing={2} alignItems="center">
              <AppLink to="/dashboard">Dashboard</AppLink>

              <AppLink to="/profile">Profile</AppLink>

              <IconButton onClick={handleLogout} sx={{ color: "white" }}>
                <LogoutIcon />
              </IconButton>
            </Stack>
          )}
        </Stack>
      </Paper>
    </Container>
  );
};

export default Header;
