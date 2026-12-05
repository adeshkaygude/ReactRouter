import React from "react";

import {
  Container,
  Grid,
  Paper,
  Button,
  Stack,
  Typography,
} from "@mui/material";

import { Link, Route, Routes, Navigate } from "react-router";

import data from "./product.json";

import ProductList from "./ProductList";
import ProductProfile from "./ProductProfile";

const ProductTask = () => {
  // Get all categories from JSON
  const categories = Object.keys(data);

  return (
    <Container sx={{ mt: 3 }}>
      <Grid container spacing={2}>
        {/* Left Side - Categories */}

        <Grid size={{ xs: 12, md: 3 }}>
          <Paper sx={{ p: 2, bgcolor: "success.light" }}>
            <Typography variant="h5" mb={2}>
              Categories
            </Typography>

            <Stack spacing={2}>
              {categories.map((category) => (
                <Button
                  key={category}
                  component={Link}
                  to={`/${encodeURIComponent(category)}`}
                  variant="contained"
                  fullWidth
                >
                  {category}
                </Button>
              ))}
            </Stack>
          </Paper>
        </Grid>

        {/* Right Side - Products / Profile */}

        <Grid size={{ xs: 12, md: 9 }}>
          <Paper sx={{ p: 2, minHeight: 400 }}>
            <Routes>
              <Route path="/" element={<Navigate to="/Smartphone" replace />} />

              <Route path="/:category" element={<ProductList />} />

              <Route path="/:category/:id" element={<ProductProfile />} />
            </Routes>
          </Paper>
        </Grid>
      </Grid>
    </Container>
  );
};

export default ProductTask;
