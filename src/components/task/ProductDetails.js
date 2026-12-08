import React from "react";

import { useParams, Link } from "react-router";

import data from "./product.json";

const ProductDetails = () => {
  const { productId } = useParams();

  // Find category
  const category = data.categories.find((cat) =>
    cat.products.some((p) => p.id === Number(productId)),
  );

  // Find product
  const product = category?.products.find((p) => p.id === Number(productId));

  if (!product) {
    return <h2>Product Not Found</h2>;
  }

  return (
    <div
      style={{
        padding: "20px",
        border: "1px solid #ddd",
        borderRadius: "8px",
      }}
    >
      <h2>Product Details</h2>

      <img
        src={product.image}
        alt={product.title}
        style={{
          width: "250px",
          height: "250px",
          objectFit: "contain",
        }}
      />

      <h2>{product.title}</h2>

      <p>
        <b>Product ID:</b> {product.id}
      </p>

      <p>
        <b>Category:</b> {category.category}
      </p>

      <p>
        <b>Brand:</b> {product.brand}
      </p>

      <p>
        <b>Price:</b> ₹{product.price}
      </p>

      <p>
        <b>Description:</b> {product.desc}
      </p>

      <Link
        to={`/${category.id}`}
        style={{
          display: "inline-block",
          padding: "10px 15px",
          backgroundColor: "#1976d2",
          color: "white",
          textDecoration: "none",
          borderRadius: "5px",
        }}
      >
        Back to Products
      </Link>
    </div>
  );
};

export default ProductDetails;
