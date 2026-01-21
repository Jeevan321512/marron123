import { useParams } from "react-router-dom";
import { useState } from "react";
import products from "../data/products";
import "./productDetails.css";

export default function ProductDetails() {
  const { slug } = useParams();

  // find product
  const product = products.find((p) => p.slug === slug);

  // IMPORTANT: handle not found
  if (!product) {
    return <h2 style={{ padding: "40px" }}>Product not found</h2>;
  }

  const [mainImage, setMainImage] = useState(product.image);

  return (
    <div className="product-details">
      {/* LEFT */}
      <div className="product-images">
        <img src={mainImage} className="main-image" />

        <div className="thumbnails">
          {[product.image, product.hoverImage].map((img, i) => (
            <img key={i} src={img} onClick={() => setMainImage(img)} />
          ))}
        </div>
      </div>

      {/* RIGHT */}
      <div className="product-info">
        <h1>{product.name}</h1>

        <p className="price">
          ₹ {product.price} <span className="mrp">MRP ₹ {product.mrp}</span>
        </p>

        <p>{product.description}</p>

        <button className="add-to-cart">ADD TO CART</button>
        <button className="buy-now">BUY IT NOW</button>
      </div>
    </div>
  );
}
