import React from "react";
import { Route, Routes } from "react-router";

const LeftComponent = React.lazy(() => import("./LeftComponent"));
const RightComponent = React.lazy(() => import("./RightComponent"));
const FilterByCity = React.lazy(() => import("./FilterByCity"));

const PracticeMain = () => {
  return (
    <div style={{ display: "flex" }}>
      <div style={{ width: "30%" }}>
        <FilterByCity />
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
