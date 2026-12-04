import React from "react";
import { Link } from "react-router";
import MenuLink from "./MenuLink";

const Header = () => {
  return (
    <header
      style={{
        backgroundColor: "#222",
        padding: "20px",
        color: "white",
      }}
    >
      <h2>My Portfolio</h2>

      <nav
        style={{
          display: "flex",
          gap: "20px",
        }}
      >
        <Link to="/" style={{ color: "white" }}>
          Home
        </Link>

        <MenuLink to="/about" end>
          About
        </MenuLink>

        <MenuLink to="/services">Services</MenuLink>

        <MenuLink to="/contact" end>
          Contact
        </MenuLink>
      </nav>
    </header>
  );
};

export default Header;
