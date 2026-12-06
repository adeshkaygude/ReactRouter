import React from "react";
import { Link } from "react-router";
import data from "./players.json";

const PlayerList = () => {
  return (
    <div>
      <h3>Player List</h3>

      {data.map((p) => (
        <div key={p.id} style={{ margin: "10px" }}>
          <Link to={`/${p.id}`}>{p.name}</Link>
        </div>
      ))}
    </div>
  );
};

export default PlayerList;
