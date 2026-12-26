
import { X, Minus, Plus, Trash2, ShoppingBag } from "lucide-react";
import { useCart } from "../context/CartContext";
import "../styles/Cart.css";

export default function CartDrawer() {
  const {
    cart,
    cartOpen,
    setCartOpen,
    removeFromCart,
    updateQuantity,
    totalItems,
    totalPrice,
    clearCart,
  } = useCart();

  function checkout() {
    if (!cart.length) return;

    const confirmed = window.confirm(
      `Place demo order for ₹${totalPrice.toLocaleString("en-IN")}? No payment will be collected.`
    );

    if (confirmed) {
      clearCart();
      setCartOpen(false);
      alert("Thank you! Your demo order is complete.");
    }
  }

  return (
    <>
      <div
        className={`cart-overlay ${cartOpen ? "active" : ""}`}
        onClick={() => setCartOpen(false)}
      />

      <aside
        className={`cart-drawer ${cartOpen ? "active" : ""}`}
        aria-hidden={!cartOpen}
        inert={!cartOpen}
      >
        <div className="cart-header">
          <div>
            <span>NOIR ESSENCE</span>
            <h2>Your Bag ({totalItems})</h2>
          </div>

          <button
            aria-label="Close bag"
            onClick={() => setCartOpen(false)}
          >
            <X size={26} />
          </button>
        </div>

        <div className="cart-items">
          {cart.length === 0 ? (
            <div className="empty-cart">
              <ShoppingBag size={55} strokeWidth={0.8} />
              <h3>Your bag is empty.</h3>
              <p>Discover your signature fragrance.</p>
              <button onClick={() => setCartOpen(false)}>
                CONTINUE EXPLORING
              </button>
            </div>
          ) : (
            cart.map((item) => (
              <div className="cart-item" key={item.cartId}>
                <div className="cart-product-visual">
                  <div
                    className="mini-perfume"
                    style={{
                      "--bottle-color": item.color,
                      "--bottle-gold": item.gold,
                    }}
                  >
                    <span>NOIR</span>
                    <small>ESSENCE</small>
                  </div>
                </div>

                <div className="cart-product-info">
                  <h3>{item.name}</h3>
                  <p>{item.size} ML · Eau de Parfum</p>

                  <strong>
                    ₹{item.price.toLocaleString("en-IN")}
                  </strong>

                  <div className="cart-quantity">
                    <button
                      aria-label="Decrease quantity"
                      onClick={() =>
                        updateQuantity(item.cartId, -1)
                      }
                    >
                      <Minus size={14} />
                    </button>

                    <span>{item.quantity}</span>

                    <button
                      aria-label="Increase quantity"
                      onClick={() =>
                        updateQuantity(item.cartId, 1)
                      }
                    >
                      <Plus size={14} />
                    </button>
                  </div>
                </div>

                <button
                  className="remove-item"
                  aria-label={`Remove ${item.name}`}
                  onClick={() =>
                    removeFromCart(item.cartId)
                  }
                >
                  <Trash2 size={17} />
                </button>
              </div>
            ))
          )}
        </div>

        {cart.length > 0 && (
          <div className="cart-summary">
            <div className="cart-total">
              <span>SUBTOTAL</span>
              <strong>
                ₹{totalPrice.toLocaleString("en-IN")}
              </strong>
            </div>

            <p>Complimentary shipping on demo orders.</p>

            <button
              className="checkout-button"
              onClick={checkout}
            >
              DEMO CHECKOUT
            </button>

            <button
              className="continue-button"
              onClick={() => setCartOpen(false)}
            >
              CONTINUE SHOPPING
            </button>
          </div>
        )}
      </aside>
    </>
  );
}
