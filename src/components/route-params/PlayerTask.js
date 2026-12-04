import React from "react";
import { Container, Grid, Paper } from "@mui/material";

import { Route, Routes } from "react-router";

import PlayerList from "./PlayerList";
import PlayerProfile from "./PlayerProfile";

const PlayerTask = () => {
  return (
    <Container sx={{ mt: 3 }}>
      <Grid container spacing={2}>
        {/* Left Side - Player List */}
        <Grid size={{ xs: 12, md: 4, lg: 3 }}>
          <Paper
            sx={{
              p: 2,
              bgcolor: "success.main",
            }}
          >
            <PlayerList />
          </Paper>
        </Grid>

        {/* Right Side - Player Profile */}
        <Grid size={{ xs: 12, md: 8, lg: 9 }}>
          <Paper
            sx={{
              p: 2,
              bgcolor: "secondary.main",
              minHeight: 350,
            }}
          >
            <Routes>
              <Route path="/:id" element={<PlayerProfile />} />
            </Routes>
          </Paper>
        </Grid>
      </Grid>
    </Container>
  );
};

export default PlayerTask;
