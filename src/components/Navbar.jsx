// src/components/Navbar.jsx
import "./Navbar.css";

export default function Navbar() {
  return (
    <nav className="navbar">
      <div className="logo">TIGER MARRÓN</div>

      <ul className="nav-links">
        <li className="sale">MARTINGALE COLLECTION</li>
        {/* <li>MARTINGALE COLLECTION</li> */}
        {/* <li>FESTIVE</li>
        <li>BAGS</li>
        <li>ACCESSORIES</li>
        <li>CORPORATE GIFTS</li>
        <li>HOME</li> */}
      </ul>
{/* 
      <div className="nav-icons">
        <span>👤</span>
        <span>🔍</span>
        <span>👜</span>
      </div> */}
    </nav>
  );
}
