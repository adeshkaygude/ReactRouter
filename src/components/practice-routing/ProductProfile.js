import React, { useMemo } from "react";
import data from "./product.json";
import { useParams } from "react-router";

const ProductProfile = () => {
  const { id } = useParams();

  // Find category using category ID
  const category = useMemo(() => {
    return data.find((p) => p.id === Number(id));
  }, [id]);

  if (!category) {
    return <h3>Category Not Found</h3>;
  }

  return (
    <div>
      <h2>{category.category}</h2>

      {/* Display all products in selected category */}
      {category.products.map((p) => (
        <div
          key={p.id}
          style={{
            backgroundColor: "white",
            padding: "10px",
            margin: "10px",
            border: "1px solid gray",
          }}
        >
          <img src={p.image} alt={p.caption} width="120" />

          <h3>{p.name}</h3>
          <p>{p.caption}</p>
          <p>
            Price: ₹<b>{p.price}</b>
          </p>
        </div>
      ))}
    </div>
  );
};

export default ProductProfile;
