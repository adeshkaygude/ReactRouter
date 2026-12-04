import React from "react";
import { Outlet } from "react-router";
import { MenuLink } from "../Header";

const About = () => {
  return (
    <div>
      <h3>welcome to about </h3>
      <p>{"About".repeat(90)}</p>
      <nav>
        <MenuLink end to="/about">
          Overview
        </MenuLink>
        <MenuLink end to="/about/team">
          Team
        </MenuLink>
      </nav>
      <section>
        <Outlet />
      </section>
    </div>
  );
};

export default About;
