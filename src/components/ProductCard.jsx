import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./ProductCard.css";

export default function ProductCard({ product }) {
  const [hovered, setHovered] = useState(false);
  const navigate = useNavigate();

  
  if (!product) return null;

  const handleClick = () => {
    if (product.slug) {
      navigate(`/product/${product.slug}`);
    }
  };

  return (
    <div
      className="product-card"
      onClick={handleClick}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{ cursor: product.slug ? "pointer" : "default" }}
    >
      {/* Discount badge */}
      {product.discount && (
        <div className="badge">SAVE {product.discount}%</div>
      )}

      {/* Product Image */}
      <img
        src={
          hovered && product.hoverImage
            ? product.hoverImage
            : product.image
        }
        alt={product.name || "Product image"}
      />

      {/* Product Name */}
      <h3>{product.name}</h3>

      {/* Price */}
      <p className="price">
        ₹{product.price}
        {product.mrp && (
          <span className="mrp"> MRP ₹{product.mrp}</span>
        )}
      </p>
    </div>
  );
}
