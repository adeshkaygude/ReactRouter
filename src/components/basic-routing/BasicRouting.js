import React from "react";
import Header from "./Header";
import { Route, Routes } from "react-router";
import Home from "./Home";
import About from "./about/About";
import Product from "./Product";
import Services from "./services/Services";
import NotFound from "./NotFound";
import Overview from "./about/Overview";
import Team from "./about/Team";

const BasicRouting = () => {
  return (
    <>
      <Header />
      <main>
        <Routes>
          <Route element={<Home />} index />
          <Route element={<About />} path="about">
            <Route index element={<Overview />} />
            <Route path="team" element={<Team />} />
          </Route>
          <Route element={<Product />} path="product" />
          <Route element={<Services />} path="service/*" />
          <Route element={<NotFound />} path="*" />
        </Routes>
      </main>
    </>
  );
};

export default BasicRouting;
