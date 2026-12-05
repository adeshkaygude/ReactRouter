import React, { useMemo } from "react";

import {
  Card,
  CardMedia,
  CardContent,
  Typography,
  Button,
  Rating,
  Stack,
} from "@mui/material";

import { useParams, Link } from "react-router";

import data from "./product.json";

const ProductProfile = () => {
  const { category, id } = useParams();

  // Find product from selected category
  const product = useMemo(() => {
    return data[category]?.find((p) => p.id === Number(id));
  }, [category, id]);

  if (!product) {
    return <Typography variant="h5">Product Not Found</Typography>;
  }

  const { name, brand, image, description, price, warranty, rating, stock } =
    product;

  return (
    <>
      <Typography variant="h4" mb={2}>
        Product Profile
      </Typography>

      <Card sx={{ maxWidth: 450 }}>
        <CardMedia component="img" height="220" image={image} alt={name} />

        <CardContent>
          <Typography variant="h5">{name}</Typography>

          <Typography>Brand: {brand}</Typography>

          <Typography>Description: {description}</Typography>

          <Typography variant="h5" color="success.main" mt={2}>
            Price: ₹{price.toLocaleString("en-IN")}
          </Typography>

          <Stack direction="row" alignItems="center" spacing={1} mt={1}>
            <Rating value={rating} precision={0.1} readOnly />
            <Typography>{rating}</Typography>
          </Stack>

          <Typography mt={2}>Warranty: {warranty}</Typography>

          <Typography>Stock: {stock}</Typography>

          <Button
            component={Link}
            to={`/${encodeURIComponent(category)}`}
            variant="contained"
            sx={{ mt: 2 }}
          >
            Back to Products
          </Button>
        </CardContent>
      </Card>
    </>
  );
};

export default ProductProfile;
