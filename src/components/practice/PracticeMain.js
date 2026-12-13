import React from "react";
import { Route, Routes } from "react-router";
import LeftComponent from "./LeftComponent";
import RightComponent from "./RightComponent";

const PracticeMain = () => {
  return (
    <div>
      <Routes>
        <Route index element={<h3>home page</h3>} />
        <Route path="leftcomponent" element={<LeftComponent />} />
        <Route path="rightcomponent" element={<RightComponent />} />
      </Routes>
    </div>
  );
};

export default PracticeMain;
