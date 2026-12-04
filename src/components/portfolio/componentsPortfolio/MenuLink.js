import React from "react";
import { NavLink } from "react-router";

const MenuLink = ({ children, ...props }) => {
  return (
    <NavLink
      {...props}
      style={({ isActive }) => ({
        color: isActive ? "yellow" : "white",
        textDecoration: "none",
        fontWeight: "bold",
      })}
    >
      {children}
    </NavLink>
  );
};

export default MenuLink;
