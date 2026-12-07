import data from "./product.json";
import { Link } from "react-router";

const ProductList = () => {
  return (
    <div>
      <h3>Product Categories</h3>

      {/* Loop through all categories */}
      {data.map((p) => (
        <div
          key={p.id}
          style={{
            backgroundColor: "yellow",
            padding: "10px",
            margin: "10px",
          }}
        >
          {/* Navigate using category ID */}
          <Link to={`/${p.id}`}>{p.category}</Link>
        </div>
      ))}
    </div>
  );
};

export default ProductList;
