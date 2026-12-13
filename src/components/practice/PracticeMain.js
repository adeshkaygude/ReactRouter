import React from "react";
import LeftComponent from "./LeftComponent";
import RightComponent from "./RightComponent";
import { Route, Routes } from "react-router";

const PracticeMain = () => {
  return (
    <div style={{ display: "flex", gap: "20px" }}>
      <div style={{ width: "30%", borderRight: "1px solid gray" }}>
        <LeftComponent />
      </div>

      <div style={{ width: "70%" }}>
        <Routes>
          <Route index element={<RightComponent />} />
          <Route path="user/:id" element={<RightComponent />} />
        </Routes>
      </div>
    </div>
  );
};

export default PracticeMain;
