import React from "react";
import { Routes, Route } from "react-router";

import PlayerList from "./PlayerList";
import PlayerProfile from "./PlayerProfile";

const PlayerTask = () => {
  return (
    <div style={{ display: "flex", gap: "20px", padding: "20px" }}>
      {/* Left Side */}
      <div style={{ width: "30%", background: "lightgreen", padding: "15px" }}>
        <PlayerList />
      </div>

      {/* Right Side */}
      <div style={{ width: "70%", background: "lightblue", padding: "15px" }}>
        <Routes>
          <Route path="/:id" element={<PlayerProfile />} />
        </Routes>
      </div>
    </div>
  );
};

export default PlayerTask;
