import React from "react";

import { NavLink } from "react-router";

import data from "./product.json";

const Categories = () => {
  return (
    <div>
      <NavLink
        to="/all"
        style={({ isActive }) => ({
          display: "block",
          padding: "10px",
          marginBottom: "8px",
          backgroundColor: isActive ? "#bdbdbd" : "#eeeeee",
          color: "black",
          textDecoration: "none",
          borderRadius: "5px",
        })}
      >
        All Categories
      </NavLink>

      {data.categories.map((cat) => (
        <NavLink
          key={cat.id}
          to={`/${cat.id}`}
          style={({ isActive }) => ({
            display: "block",
            padding: "10px",
            marginBottom: "8px",
            backgroundColor: isActive ? "#bdbdbd" : "#eeeeee",
            color: "black",
            textDecoration: "none",
            borderRadius: "5px",
          })}
        >
          {cat.category}
        </NavLink>
      ))}
    </div>
  );
};

export default Categories;
