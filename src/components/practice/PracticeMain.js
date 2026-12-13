import React from "react";
import { Route, Routes } from "react-router";
import LeftComponent from "./LeftComponent";
import RightComponent from "./RightComponent";
import Header from "./Header";

const PracticeMain = () => {
  return (
    <div>
      <Header />
      <Routes>
        <Route index element={<h3>home page</h3>} />
        <Route path="leftcomponent" element={<LeftComponent />} />
        {/* <Route path="rightcomponent" element={<RightComponent />} /> */}
        <Route path="user/:id" element={<RightComponent />} />
      </Routes>
    </div>
  );
};

export default PracticeMain;
