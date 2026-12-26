
import { useState } from "react";
import { ShoppingBag, Menu, X } from "lucide-react";
import { useCart } from "../context/CartContext";
import "../styles/Navbar.css";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { totalItems, setCartOpen } = useCart();

  return (
    <header className="navbar">
      <a href="#home" className="brand">
        NOIR<span>ESSENCE</span>
      </a>

      <nav className={`nav-links ${menuOpen ? "active" : ""}`}>
        <a href="#home" onClick={() => setMenuOpen(false)}>
          Home
        </a>

        <a href="#collection" onClick={() => setMenuOpen(false)}>
          Collection
        </a>

        <a href="#story" onClick={() => setMenuOpen(false)}>
          Our Story
        </a>

        <a href="#notes" onClick={() => setMenuOpen(false)}>
          Fragrance
        </a>
      </nav>

      <div className="nav-actions">
        <button
          className="bag-button"
          aria-label="Shopping bag"
          onClick={() => setCartOpen(true)}
        >
          <ShoppingBag size={21} strokeWidth={1.4} />
          <span>{totalItems}</span>
        </button>

        <button
          className="menu-button"
          aria-label="Toggle menu"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X /> : <Menu />}
        </button>
      </div>
    </header>
  );
}
