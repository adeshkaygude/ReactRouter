import React from "react";
import { Navigate, Route, Routes } from "react-router";

import Grid from "@mui/material/Grid";
import Paper from "@mui/material/Paper";
import Box from "@mui/material/Box";

import PlayerCategory from "./PlayerCategory";
import PlayerList from "./PlayerList";
import PlayerDetail from "./PlayerDetail";

import FilterByGender from "./FilterByGender";
import FilterByCity from "./FilterByCity";
import FilterByAge from "./FilterByAge";

const PlayerParent = () => {
  return (
    <Box sx={{ p: 2 }}>
      <Grid container spacing={2}>
        {/* Left Side - Sidebar */}
        <Grid size={{ xs: 12, md: 4, lg: 3 }}>
          <Box
            sx={{
              maxHeight: "calc(100vh - 32px)",
              overflowY: "auto",
              display: "flex",
              flexDirection: "column",
              gap: 2,
              pr: 1,
            }}
          >
            <Paper sx={{ p: 2 }}>
              <PlayerCategory />
            </Paper>

            <Paper sx={{ p: 2 }}>
              <FilterByGender />
            </Paper>

            <Paper sx={{ p: 2 }}>
              <FilterByCity />
            </Paper>

            <Paper sx={{ p: 2 }}>
              <FilterByAge />
            </Paper>
          </Box>
        </Grid>

        {/* Right Side - Player List */}
        <Grid size={{ xs: 12, md: 8, lg: 9 }}>
          <Routes>
            <Route index element={<Navigate to="/all" replace />} />

            <Route path="all" element={<PlayerList />} />

            <Route path=":category" element={<PlayerList />} />

            <Route path="details/:playerId" element={<PlayerDetail />} />
          </Routes>
        </Grid>
      </Grid>
    </Box>
  );
};

export default PlayerParent;
