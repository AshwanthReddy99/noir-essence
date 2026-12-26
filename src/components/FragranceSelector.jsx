
import { useState, useEffect, useRef } from "react";
import {
  ArrowLeft,
  ArrowRight,
  ShoppingBag,
} from "lucide-react";
import gsap from "gsap";
import PerfumeScene from "./PerfumeScene";
import { products } from "../data/products";
import { useCart } from "../context/CartContext";
import "../styles/FragranceSelector.css";

export default function FragranceSelector() {
  const [selected, setSelected] = useState(0);
  const [size, setSize] = useState(100);
  const infoRef = useRef(null);
  const { addToCart } = useCart();

  const product = products[selected];

  const price =
    product.price +
    (size === 50 ? -1500 : size === 150 ? 2000 : 0);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        infoRef.current,
        { opacity: 0, y: 25 },
        {
          opacity: 1,
          y: 0,
          duration: 0.65,
          ease: "power2.out",
        }
      );
    });

    return () => ctx.revert();
  }, [selected]);

  function changeProduct(direction) {
    setSelected(
      (current) =>
        (current + direction + products.length) %
        products.length
    );
  }

  return (
    <section
      className="fragrance-selector"
      id="notes"
      style={{
        "--product-glow": product.background,
        "--product-accent": product.gold,
      }}
    >
      <div className="selector-glow" />

      <div className="selector-header">
        <span>THE SIGNATURE COLLECTION</span>
        <h2>Discover your essence.</h2>
      </div>

      <div className="selector-layout">
        <div className="selector-visual">
          <span className="product-number">
            {product.number}
          </span>

          <div className="selector-ring" />

          <div className="selector-canvas">
            <PerfumeScene
              color={product.color}
              gold={product.gold}
              name={product.name}
              size={size}
              interactive={true}
            />
          </div>

          <div className="selector-arrows">
            <button
              aria-label="Previous fragrance"
              onClick={() => changeProduct(-1)}
            >
              <ArrowLeft size={20} />
            </button>

            <span>
              {selected + 1} / {products.length}
            </span>

            <button
              aria-label="Next fragrance"
              onClick={() => changeProduct(1)}
            >
              <ArrowRight size={20} />
            </button>
          </div>
        </div>

        <div className="selector-info">
          <div ref={infoRef}>
            <span className="selector-subtitle">
              {product.subtitle}
            </span>

            <h3>{product.name}</h3>

            <p className="selector-description">
              {product.description}
            </p>

            <div className="selector-notes">
              {product.notes.map((note) => (
                <span key={note}>{note}</span>
              ))}
            </div>
          </div>

          <div className="selector-options">
            <p>CHOOSE YOUR FRAGRANCE</p>

            <div className="fragrance-colors">
              {products.map((item, index) => (
                <button
                  key={item.id}
                  title={item.name}
                  aria-label={item.name}
                  aria-pressed={selected === index}
                  className={
                    selected === index ? "selected" : ""
                  }
                  style={{ "--swatch": item.color }}
                  onClick={() => setSelected(index)}
                />
              ))}
            </div>
          </div>

          <div className="selector-options">
            <p>SELECT VOLUME</p>

            <div className="size-options">
              {[50, 100, 150].map((volume) => (
                <button
                  key={volume}
                  aria-pressed={size === volume}
                  className={
                    size === volume ? "selected" : ""
                  }
                  onClick={() => setSize(volume)}
                >
                  {volume} ML
                </button>
              ))}
            </div>
          </div>

          <div className="selector-purchase">
            <span>
              ₹{price.toLocaleString("en-IN")}
            </span>

            <button
              className="selector-add"
              onClick={() => addToCart(product, size)}
            >
              <ShoppingBag size={18} />
              ADD TO BAG
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
