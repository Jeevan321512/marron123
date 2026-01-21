import { useState, useMemo } from "react";
import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Sidebar from "../components/Sidebar";
import ProductGrid from "../components/ProductGrid";
import products from "../data/products";

import "./Collection.css";

export default function Collection() {
  const [inStock, setInStock] = useState(false);
  const [price, setPrice] = useState(16000);

  // Filter products
  const filteredProducts = useMemo(() => {
    return products.filter(
      (p) => (!inStock || p.inStock) && p.price <= price
    );
  }, [inStock, price]);

  return (
    <>
      {/* NAVBAR */}
      <Navbar />

      {/* HERO / BANNER SECTION */}
      <Hero
        title="MARTINGALE COLLECTION"
        subtitle="Handcrafted Leather Essentials"
        backgroundImage="https://www.tigermarron.com/cdn/shop/files/martingale_banner.jpg"
      />

      {/* COLLECTION CONTENT */}
      <div className="collection">
        <Sidebar
          inStock={inStock}
          price={price}
          setInStock={setInStock}
          setPrice={setPrice}
        />

        <div className="products-section">
          <div className="sort">
            <span>SORT BY : </span>
            <select>
              <option>Featured</option>
              <option>Price: Low to High</option>
              <option>Price: High to Low</option>
            </select>
          </div>

          <ProductGrid products={filteredProducts} />
        </div>
      </div>
    </>
  );
}
