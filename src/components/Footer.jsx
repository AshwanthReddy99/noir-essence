
import { ArrowUpRight, ArrowUp } from "lucide-react";
import "../styles/Footer.css";

export default function Footer() {
  return (
    <footer className="luxury-footer">
      <div className="footer-top">
        <span>MORE THAN A FRAGRANCE</span>

        <h2>
          Make your presence
          <em> unforgettable.</em>
        </h2>

        <a href="#collection" className="footer-explore">
          DISCOVER THE COLLECTION
          <ArrowUpRight size={20} />
        </a>
      </div>

      <div className="footer-main">
        <div className="footer-brand">
          <h3>NOIR ESSENCE</h3>
          <p>
            An exploration of individuality,
            elegance and invisible luxury.
          </p>
        </div>

        <div className="footer-links">
          <h4>EXPLORE</h4>
          <a href="#home">Home</a>
          <a href="#collection">Collection</a>
          <a href="#story">Our Story</a>
          <a href="#notes">Fragrances</a>
        </div>

        <div className="footer-links">
          <h4>OUR FRAGRANCES</h4>
          <a href="#notes">Midnight Oud</a>
          <a href="#notes">Velvet Rose</a>
          <a href="#notes">Golden Amber</a>
        </div>

        <div className="footer-links">
          <h4>THE EXPERIENCE</h4>
          <p>Designed to be remembered.</p>
          <a href="#home" className="back-to-top">
            BACK TO TOP <ArrowUp size={16} />
          </a>
        </div>
      </div>

      <div className="footer-bottom">
        <p>
          © {new Date().getFullYear()} NOIR ESSENCE.
          All rights reserved.
        </p>

        <span>
          A CONCEPT FRAGRANCE EXPERIENCE
        </span>
      </div>

      <div className="footer-watermark" aria-hidden="true">
        NOIR ESSENCE
      </div>
    </footer>
  );
}
