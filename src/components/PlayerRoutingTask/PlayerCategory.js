import React from "react";
import { NavLink } from "react-router";

import Button from "@mui/material/Button";
import Stack from "@mui/material/Stack";
import Box from "@mui/material/Box";

import data from "./players.json";

const PlayerCategory = () => {
  return (
    <>
      <h3>Players Category</h3>

      <Box
        sx={{
          maxHeight: 350,
          overflowY: "auto",
          pr: 1,
        }}
      >
        <Stack spacing={1}>
          <NavLink to="/all" style={{ textDecoration: "none" }}>
            {({ isActive }) => (
              <Button variant={isActive ? "contained" : "outlined"} fullWidth>
                All Categories
              </Button>
            )}
          </NavLink>

          {data.categories.map((cat) => (
            <NavLink
              key={cat.id}
              to={`/${cat.id}`}
              style={{ textDecoration: "none" }}
            >
              {({ isActive }) => (
                <Button variant={isActive ? "contained" : "outlined"} fullWidth>
                  {cat.category}
                </Button>
              )}
            </NavLink>
          ))}
        </Stack>
      </Box>
    </>
  );
};

export default PlayerCategory;
