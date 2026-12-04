import React from "react";
import { Route, Routes } from "react-router";
import { MenuLink } from "../Header";
import NotFound from "../NotFound";
import Designing from "./Designing";
import Legal from "./Legal";
import Marketing from "./Marketing";

const Services = () => {
  return (
    <div>
      <h3>Welcome to Service</h3>
      <p>{"Services content".repeat(90)}</p>
      <hr />

      <nav>
        <MenuLink to="/service" end>
          Designing
        </MenuLink>
        <MenuLink to="/service/marketing">Marketing</MenuLink>
        <MenuLink to="/service/legal">Legal</MenuLink>
      </nav>

      <section>
        <Routes>
          <Route index element={<Designing />} />
          <Route path="legal" element={<Legal />} />
          <Route path="marketing" element={<Marketing />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </section>
    </div>
  );
};

export default Services;
