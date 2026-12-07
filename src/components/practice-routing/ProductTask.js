
import { Route, Routes } from "react-router";
import ProductList from "./ProductList";
import ProductProfile from "./ProductProfile";

const ProductTask = () => {
 
  return (
    <div style={{ display: "flex", gap: "20", padding: "5px", margin: "5px" }}>
      <div style={{ width: "30%", margin: "5px", padding: "5px" }}>
        <ProductList />
      </div>
      <div style={{ width: "70%", margin: "5px", padding: "5px" }}>
        <Routes>
          <Route path="/:id" element={<ProductProfile />} />
        </Routes>
      </div>
    </div>
  );
};

export default ProductTask;
