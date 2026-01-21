// src/components/Hero.jsx
import "./Hero.css";

export default function Hero({
  title = "MARTINGALE COLLECTION",
  subtitle = "",
  backgroundImage = "https://www.tigermarron.com/cdn/shop/collections/Martingale_opening_banner_1.png?v=1746782484&width=2000",
}) {
  return (
    <div
      className="hero"
      style={{ backgroundImage: `url(${backgroundImage})` }}
    >
      <div className="hero-content">
        <h1>{title}</h1>
        {subtitle && <p>{subtitle}</p>}
      </div>
    </div>
  );
}
