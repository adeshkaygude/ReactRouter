import React from "react";
import { Link, Route, Routes } from "react-router";
import Home from "./Home";
import About from "./About";

const PracticeRoute = () => {
  return (
    <div>
      <Link to={"/"}>Home Page </Link>
      <Link to={"/about"}>About Page </Link>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
      </Routes>
    </div>
  );
};

export default PracticeRoute;
