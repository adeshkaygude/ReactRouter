import React from "react";
import { Button, Stack } from "@mui/material";
import { Link } from "react-router";
import data from "./players.json";

const PlayerList = () => {
  return (
    <div>
      <h3>Player List</h3>

      <Stack spacing={2}>
        {data.map((p) => (
          <Button
            key={p.id}
            component={Link}
            to={`/${p.id}`}
            variant="contained"
            fullWidth
          >
            {p.name}
          </Button>
        ))}
      </Stack>
    </div>
  );
};

export default PlayerList;
