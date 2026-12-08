import React, { useMemo } from "react";

import { Link, useParams } from "react-router";

import data from "./product.json";

const PList = () => {
  const { category } = useParams();

  // Get products according to category
  const products = useMemo(() => {
    if (category === "all") {
      return data.categories.flatMap((cat) => cat.products);
    }

    const selectedCategory = data.categories.find(
      (cat) => cat.id === Number(category),
    );

    return selectedCategory ? selectedCategory.products : [];
  }, [category]);

  return (
    <div>
      <h2>Product List</h2>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
          gap: "15px",
        }}
      >
        {products.map((p) => (
          <div
            key={p.id}
            style={{
              border: "1px solid #ddd",
              padding: "12px",
              borderRadius: "8px",
            }}
          >
            <Link
              to={`/details/${p.id}`}
              style={{
                color: "black",
                textDecoration: "none",
              }}
            >
              <img
                src={p.thumbnail}
                alt={p.title}
                style={{
                  width: "100%",
                  height: "180px",
                  objectFit: "contain",
                }}
              />

              <h3>{p.title}</h3>

              <p>
                <b>Price:</b> ₹{p.price}
              </p>

              <p>{p.desc}</p>

              <button
                style={{
                  padding: "10px 15px",
                  backgroundColor: "#1976d2",
                  color: "white",
                  border: "none",
                  borderRadius: "5px",
                  cursor: "pointer",
                }}
              >
                View Details
              </button>
            </Link>
          </div>
        ))}
      </div>

      {products.length === 0 && <h3>No Products Found</h3>}
    </div>
  );
};

export default PList;
