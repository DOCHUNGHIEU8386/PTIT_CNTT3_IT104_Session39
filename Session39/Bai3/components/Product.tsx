import React from "react";
import { products, Product } from "./data";

const ProductList: React.FC = () => {
  return (
    <div style={{ padding: "20px" }}>
      <h2>Danh sách sản phẩm</h2>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(250px, 1fr))",
          gap: "20px",
        }}
      >
        {products.map((product: Product) => (
          <div
            key={product.id}
            style={{
              border: "1px solid #ddd",
              borderRadius: "10px",
              padding: "15px",
              textAlign: "center",
              boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
            }}
          >
            <img
              src={product.imageUrl}
              alt={product.name}
              style={{ width: "100%", height: "180px", objectFit: "cover", borderRadius: "8px" }}
            />
            <h3>{product.name}</h3>
            <p>{product.description}</p>
            <p style={{ fontWeight: "bold", color: "green" }}>
              {product.price.toLocaleString()} VND
            </p>
            <button
              style={{
                padding: "8px 16px",
                border: "none",
                background: "blue",
                color: "white",
                borderRadius: "6px",
                cursor: "pointer",
              }}
            >
              Mua ngay
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProductList;
