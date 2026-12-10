import React, { lazy, Suspense } from "react";
import Header from "./Header";
import { Route, Routes } from "react-router";

const Home = lazy(() => import("./Home"));
const About = lazy(() => import("./About"));
const Contact = lazy(() => import("./Contact"));
const Services = lazy(() => import("./Services"));

const LazyLoading = () => {
  return (
    <>
      <Header />

      <Suspense fallback={<h3>Loading...</h3>}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/services" element={<Services />} />
        </Routes>
      </Suspense>
    </>
  );
};

export default LazyLoading;
