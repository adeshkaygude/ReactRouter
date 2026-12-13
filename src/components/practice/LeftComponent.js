import React from "react";
import data from "./user.json";
import { Link } from "react-router";

const LeftComponent = () => {
  return (
    <div>
      <h3>User List</h3>

      {data.map((d) => (
        <div key={d.id}>
          <Link to={`/user/${d.id}`}>{d.name}</Link>
        </div>
      ))}
    </div>
  );
};

export default LeftComponent;
