import React from "react";
import Container from "@mui/material/Container";
import Grid from "@mui/material/Grid";
import Paper from "@mui/material/Paper";

import { Navigate, Route, Routes } from "react-router";

import Categories from "./Categories";
import PList from "./PList";
import ProductDetails from "./ProductDetails";

const Estore = () => {
  return (
    <Container sx={{ mt: 3 }}>
      <Grid container spacing={2}>
        {/* Left Side - Categories */}
        <Grid size={{ xs: 12, md: 4, lg: 3 }}>
          <Paper sx={{ p: 2 }}>
            <h3>Categories</h3>
            <Categories />
          </Paper>
        </Grid>

        {/* Right Side - Products and Details */}
        <Grid size={{ xs: 12, md: 8, lg: 9 }}>
          <Routes>
            <Route index element={<Navigate to="/all" replace />} />

            <Route path="all" element={<PList />} />

            <Route path=":category" element={<PList />} />

            <Route path="details/:productId" element={<ProductDetails />} />
          </Routes>
        </Grid>
      </Grid>
    </Container>
  );
};

export default Estore;
