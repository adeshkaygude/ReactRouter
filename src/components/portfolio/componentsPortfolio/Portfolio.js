import React from "react";
import { Routes, Route } from "react-router";

import Header from "./Header";

import Home from "../pagesPortfolio/Home";
import About from "../pagesPortfolio/About";
import Services from "../pagesPortfolio/Services";
import Contact from "../pagesPortfolio/Contact";
import NotFound from "../pagesPortfolio/NotFound";

const Portfolio = () => {
  return (
    <>
      <Header />

      <Routes>
        {/* Main Routes */}
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />

        {/* Nested Routes */}
        <Route path="/services" element={<Services />}>
          <Route index element={<h3>Welcome to Services</h3>} />

          <Route path="web" element={<h3>Web Development</h3>} />

          <Route path="app" element={<h3>App Development</h3>} />
        </Route>

        {/* Not Found Route */}
        <Route path="*" element={<NotFound />} />
      </Routes>
    </>
  );
};

export default Portfolio;
