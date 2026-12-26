
import { ArrowUpRight } from "lucide-react";
import { products } from "../data/products";
import { useCart } from "../context/CartContext";
import "../styles/Collection.css";

export default function Collection() {
  const { addToCart } = useCart();

  return (
    <section className="collection" id="collection">
      <div className="collection-heading">
        <span>EXCEPTIONAL BY NATURE</span>
        <h2>The Collection.</h2>
        <p>Three fragrances. Three identities. One signature.</p>
      </div>

      <div className="collection-grid">
        {products.map((product) => (
          <article className="collection-card" key={product.id}>
            <div
              className="collection-visual"
              style={{
                "--card-glow": product.background,
                "--bottle-color": product.color,
                "--bottle-gold": product.gold,
              }}
            >
              <span className="collection-number">
                {product.number}
              </span>

              <div className="collection-bottle">
                <div className="collection-cap" />

                <div className="collection-label">
                  <h4>NOIR</h4>
                  <span>ESSENCE</span>
                  <small>{product.name}</small>
                  <small>100 ML</small>
                </div>
              </div>
            </div>

            <div className="collection-info">
              <span>EAU DE PARFUM — 100 ML</span>
              <h3>{product.name}</h3>
              <p>{product.notes.join(" · ")}</p>

              <div className="collection-purchase">
                <strong>
                  ₹{product.price.toLocaleString("en-IN")}
                </strong>

                <button
                  onClick={() => addToCart(product, 100)}
                >
                  ADD TO BAG
                  <ArrowUpRight size={16} />
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
