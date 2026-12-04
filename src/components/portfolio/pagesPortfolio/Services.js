import React from "react";
import { Link, Outlet } from "react-router";

const Services = () => {
  return (
    <div>
      <h1>Services Page</h1>

      <Link to="web">Web Development</Link>
      {" | "}
      <Link to="app">App Development</Link>

      <Outlet />
    </div>
  );
};

export default Services;
