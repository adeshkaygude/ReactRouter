import React, { useMemo } from "react";

import { Link, useParams, useSearchParams } from "react-router";

import data from "./product.json";

import Card from "@mui/material/Card";
import Grid from "@mui/material/Grid";
import Box from "@mui/material/Box";
import Rating from "@mui/material/Rating";
import Typography from "@mui/material/Typography";

// Single Product Component
const Product = ({ id, thumbnail, title, brand, price, desc, rating }) => {
  return (
    <Card sx={{ height: "100%" }}>
      <Link
        to={`/details/${id}`}
        style={{
          color: "#000",
          textDecoration: "none",
        }}
      >
        <img
          src={thumbnail}
          alt={title}
          style={{
            width: "100%",
            height: 200,
            objectFit: "contain",
          }}
        />

        <Box sx={{ p: 2 }}>
          <h3>{title}</h3>

          <p>
            <b>Brand:</b> {brand}
          </p>

          <p>
            <b>Price:</b> ₹{price}
          </p>

          <p>{desc}</p>

          {/* Product Rating */}
          <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
            <Rating value={Number(rating) || 0} precision={0.5} readOnly />

            <Typography variant="body2">({rating || 0}/5)</Typography>
          </Box>
        </Box>
      </Link>
    </Card>
  );
};

// Product List Component
const PList = () => {
  const { category } = useParams();

  const [searchParams] = useSearchParams();

  // Get URL parameters
  const brandParam = searchParams.get("brand");
  const ratingParam = searchParams.get("rating");
  const minPrice = searchParams.get("minPrice");
  const maxPrice = searchParams.get("maxPrice");

  const products = useMemo(() => {
    // Step 1: Get all products
    let result = data.categories.flatMap((cat) => cat.products);

    // Step 2: Category filter
    if (category && category !== "all") {
      result = result.filter((p) => p.categoryId === Number(category));
    }

    // Step 3: Brand filter
    const brandArr = brandParam ? brandParam.split(",").filter(Boolean) : [];

    if (brandArr.length > 0) {
      result = result.filter((p) => brandArr.includes(p.brand));
    }

    // Step 4: Rating filter
    if (ratingParam) {
      const rating = Number(ratingParam);

      result = result.filter((p) => Number(p.rating) >= rating);
    }

    // Step 5: Price filter
    if (minPrice !== null) {
      result = result.filter((p) => Number(p.price) >= Number(minPrice));
    }

    if (maxPrice !== null) {
      result = result.filter((p) => Number(p.price) <= Number(maxPrice));
    }

    return result;
  }, [category, brandParam, ratingParam, minPrice, maxPrice]);

  return (
    <>
      <h2>Product List</h2>

      <Grid container spacing={2}>
        {products.map((p) => (
          <Grid size={{ xs: 12, sm: 6, md: 4 }} key={p.id}>
            <Product {...p} />
          </Grid>
        ))}
      </Grid>

      {products.length === 0 && <h3>No Products Found</h3>}
    </>
  );
};

export default PList;
