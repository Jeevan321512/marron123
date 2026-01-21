import { useParams } from "react-router-dom";
import { useState } from "react";
import products from "../data/products";
import "./Product.css";

export default function Product() {
  const { slug } = useParams();
  const product = products.find((p) => p.slug === slug);

  const [mainImage, setMainImage] = useState(product?.image);
  const [qty, setQty] = useState(1);
  const [personalization, setPersonalization] = useState("NO");

  if (!product) return <h2>Product not found</h2>;

  return (
    <div className="product-page">
      {/* LEFT */}
      <div className="product-images">
        <img className="main-image" src={mainImage} alt={product.name} />

        <div className="thumbnails">
          {[product.image, product.hoverImage].map(
            (img, i) =>
              img && (
                <img key={i} src={img} onClick={() => setMainImage(img)} />
              )
          )}
        </div>
      </div>

      {/* RIGHT */}
      <div className="product-info">
        <span className="save-badge">SAVE {product.discount}%</span>

        <h1>{product.name}</h1>

        <p className="price">
          ₹{product.price}
          <span className="mrp">₹{product.mrp}</span>
        </p>

        <p className="tax">(Inclusive of all taxes)</p>

        {/* BEST PRICE BOX */}
        <div className="offer-box">
          <h4>Best Price ₹15,200</h4>
          <div className="offer">
            Flat ₹200 Discount
            <span className="coupon">FLAT200</span>
          </div>
          <div className="offer">
            Get 5% off on first order
            <span className="coupon">SAVE5</span>
          </div>
        </div>

        {/* QUANTITY */}
        <div className="qty-box">
          <button onClick={() => qty > 1 && setQty(qty - 1)}>-</button>
          <span>{qty}</span>
          <button onClick={() => setQty(qty + 1)}>+</button>
        </div>

        {/* PERSONALIZATION */}
        <div className="personalization">
          <p>PERSONALIZATION</p>
          {["GOLD ₹300", "SILVER ₹300", "PLAIN ₹300", "NO"].map((p) => (
            <label key={p}>
              <input
                type="radio"
                checked={personalization === p}
                onChange={() => setPersonalization(p)}
              />
              {p}
            </label>
          ))}
        </div>

        {/* BUTTONS */}
        <button className="add-cart">ADD TO CART</button>
        <button className="buy-now">BUY IT NOW</button>

        <p className="wishlist">♡ ADD TO WISHLIST</p>

        {/* ACCORDION */}
        <div className="accordion">
          <details>
            <summary>Description</summary>
            <p>Premium handcrafted leather product.</p>
          </details>

          <details>
            <summary>Shipping & Delivery</summary>
            <p>Delivered in 3–5 working days.</p>
          </details>

          <details>
            <summary>Returns</summary>
            <p>7 days easy returns.</p>
          </details>
        </div>
      </div>
    </div>
  );
}
