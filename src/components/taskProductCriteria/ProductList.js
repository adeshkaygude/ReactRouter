import React from "react";

import {
  Button,
  Grid,
  Card,
  CardMedia,
  CardContent,
  Typography,
} from "@mui/material";

import { Link, useParams } from "react-router";

import data from "./product.json";

const ProductList = () => {
  const { category } = useParams();

  // Get products according to category
  const products = data[category];

  if (!products) {
    return <Typography>Category Not Found</Typography>;
  }

  return (
    <>
      <Typography variant="h4" mb={3}>
        {category} Products
      </Typography>

      <Grid container spacing={2}>
        {products.map((p) => (
          <Grid key={p.id} size={{ xs: 12, sm: 6, md: 4 }}>
            <Card>
              <CardMedia
                component="img"
                height="150"
                image={p.image}
                alt={p.name}
              />

              <CardContent>
                <Typography variant="h6">{p.name}</Typography>

                <Typography color="success.main" mb={2}>
                  ₹{p.price.toLocaleString("en-IN")}
                </Typography>

                {/* <Button
                  component={Link}
                  to={`/${encodeURIComponent(category)}/${p.id}`}
                  variant="contained"
                  fullWidth
                >
                  View Details
                </Button> */}
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </>
  );
};

export default ProductList;
