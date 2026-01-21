// src/components/Sidebar.jsx
import { useState } from "react";

export default function Sidebar({ inStock, price, setInStock, setPrice }) {
  const [open, setOpen] = useState({
    availability: true,
    price: true,
  });

  return (
    <aside className="sidebar">
      {/* Availability */}
      <div className="filter-group">
        <button
          className="filter-title"
          onClick={() =>
            setOpen({ ...open, availability: !open.availability })
          }
        >
          AVAILABILITY
          <span>{open.availability ? "−" : "+"}</span>
        </button>

        {open.availability && (
          <label className="switch">
            <input
              type="checkbox"
              checked={inStock}
              onChange={() => setInStock(!inStock)}
            />
            <span>In stock only</span>
          </label>
        )}
      </div>

      {/* Price */}
      <div className="filter-group">
        <button
          className="filter-title"
          onClick={() => setOpen({ ...open, price: !open.price })
          }
        >
          PRICE
          <span>{open.price ? "−" : "+"}</span>
        </button>

        {open.price && (
          <>
            <input
              type="range"
              min="0"
              max="16000"
              value={price}
              onChange={(e) => setPrice(Number(e.target.value))}
              className="price-slider"
            />
            <p className="price-text">₹ 0 – ₹ {price}</p>
          </>
        )}
      </div>
    </aside>
  );
}
