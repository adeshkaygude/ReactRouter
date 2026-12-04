import React from "react";
import { Routes, Route, Link } from "react-router";

import Home from "./Home";
import About from "./About";
import Contact from "./Contact";

const Header = () => {
  return (
    <div>
      <h2>React Router Example</h2>

      {/* Navigation Links */}
      <nav>
        <Link to="/">Home</Link> |<Link to="/about">About</Link> |
        <Link to="/contact">Contact</Link>
      </nav>

      {/* Routing */}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </div>
  );
};

export default Header;
