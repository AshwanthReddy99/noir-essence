
import {
  createContext,
  useContext,
  useState,
  useEffect,
} from "react";

const CartContext = createContext();

export function CartProvider({ children }) {
  const [cart, setCart] = useState(() => {
    try {
      const saved = JSON.parse(
        localStorage.getItem("noir-cart") || "[]"
      );
      return Array.isArray(saved) ? saved : [];
    } catch {
      return [];
    }
  });

  const [cartOpen, setCartOpen] = useState(false);

  useEffect(() => {
    localStorage.setItem(
      "noir-cart",
      JSON.stringify(cart)
    );
  }, [cart]);

  function addToCart(product, size = 100) {
    const cartId = `${product.id}-${size}`;

    const price =
      product.price +
      (size === 50 ? -1500 : size === 150 ? 2000 : 0);

    setCart((previous) => {
      const existing = previous.find(
        (item) => item.cartId === cartId
      );

      if (existing) {
        return previous.map((item) =>
          item.cartId === cartId
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }

      return [
        ...previous,
        {
          ...product,
          cartId,
          size,
          price,
          quantity: 1,
        },
      ];
    });

    setCartOpen(true);
  }

  function removeFromCart(cartId) {
    setCart((previous) =>
      previous.filter((item) => item.cartId !== cartId)
    );
  }

  function updateQuantity(cartId, change) {
    setCart((previous) =>
      previous
        .map((item) =>
          item.cartId === cartId
            ? {
                ...item,
                quantity: item.quantity + change,
              }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  }

  function clearCart() {
    setCart([]);
  }

  const totalItems = cart.reduce(
    (total, item) => total + item.quantity,
    0
  );

  const totalPrice = cart.reduce(
    (total, item) =>
      total + item.price * item.quantity,
    0
  );

  return (
    <CartContext.Provider
      value={{
        cart,
        cartOpen,
        setCartOpen,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        totalItems,
        totalPrice,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  return useContext(CartContext);
}
