import React from "react";
import { NavLink } from "react-router";

// Reusable MenuLink Component
export const MenuLink = ({ children, ...props }) => (
  <NavLink
    {...props}
    style={({ isActive }) => ({
      padding: 10,
      margin: 5,
      textDecoration: "none",
      color: isActive ? "blue" : "#000",
      fontWeight: isActive ? "bold" : "normal",
    })}
  >
    {children}
  </NavLink>
);

// Header Component
const Header = () => {
  return (
    <header
      style={{
        padding: 20,
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
      }}
    >
      <figure>
        <img style={{ width: 100 }} src="YOUR_LOGO_URL" alt="Logo" />
      </figure>

      <nav>
        <MenuLink to="/">Home</MenuLink>
        <MenuLink to="/about">About</MenuLink>
        <MenuLink to="/product">Product</MenuLink>
        <MenuLink to="/service">Service</MenuLink>
      </nav>
    </header>
  );
};

export default Header;
