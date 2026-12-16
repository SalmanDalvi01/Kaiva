import React from "react";
import { useState, useEffect } from "react";
import toast from "react-hot-toast";
import useAuth from "./useAuth";
import CartContext from "./CartContext";

function CartProvider({ children }) {

  const { currentUser } = useAuth();
  const [cartItems, setCartItems] = useState([]);

  const cartKey = currentUser ? `kaiva_cart_${currentUser.email}`: "kaiva_cart_guest";

  useEffect(() => {
  const savedCart = localStorage.getItem(cartKey);

  setCartItems(savedCart ? JSON.parse(savedCart) : []);
}, [cartKey]);



  useEffect(() => {
    localStorage.setItem(cartKey, JSON.stringify(cartItems));
  }, [cartItems,cartKey]);
  

  function addToCart(product, quantity = 1) {
    const existingProduct = cartItems.find((item) => item.id === product.id);

    if (existingProduct) {
      setCartItems(
        cartItems.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + quantity }
            : item,
        ),
      );
    } else {
      setCartItems([...cartItems, { ...product, quantity }]);
    }

    toast.success("Product Added To Cart");
  }

  function removeFromCart(id) {
    setCartItems((prevItem) => prevItem.filter((item) => item.id !== id));

    toast.error("Product Removed From Cart");
  }

  function increaseQuantity(id) {
    setCartItems(
      cartItems.map((item) => {
        return item.id === id ? { ...item, quantity: item.quantity + 1 } : item;
      }),
    );
  }

  function decreaseQuantity(id) {
    const product = cartItems.find((item) => item.id === id);

    if (product.quantity === 1) {
      removeFromCart(id);
      return;
    }

    setCartItems(
      cartItems.map((item) =>
        item.id === id ? { ...item, quantity: item.quantity - 1 } : item,
      ),
    );
  }

  return (
    <>
      <CartContext.Provider
        value={{
          cartItems,
          setCartItems,
          addToCart,
          removeFromCart,
          increaseQuantity,
          decreaseQuantity,
        }}
      >
        {children}
      </CartContext.Provider>
    </>
  );
}

export default CartProvider;
