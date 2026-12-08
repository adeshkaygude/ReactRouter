import React from "react";

import { Routes, Route, Navigate } from "react-router";

import Categories from "./Categories";
import PList from "./PList";
import ProductDetails from "./ProductDetails";

const Estore = () => {
  return (
    <div
      style={{
        display: "flex",
        gap: "20px",
        padding: "20px",
        flexWrap: "wrap",
      }}
    >
      {/* Left Side */}
      <div
        style={{
          width: "250px",
          border: "1px solid #ddd",
          padding: "15px",
          borderRadius: "8px",
        }}
      >
        <h2>Categories</h2>

        <Categories />
      </div>

      {/* Right Side */}
      <div style={{ flex: 1, minWidth: "280px" }}>
        <Routes>
          <Route index element={<Navigate to="/all" replace />} />

          <Route path="all" element={<PList />} />

          <Route path=":category" element={<PList />} />

          <Route path="details/:productId" element={<ProductDetails />} />
        </Routes>
      </div>
    </div>
  );
};

export default Estore;
