import React from "react";
import { useState, useEffect } from "react";
import toast from "react-hot-toast";
import useAuth from "./useAuth";
import WishlistContext from "./WishlistContext";


function UserWishlistProvider({ children, wishlistKey }) {

  const [wishlistItems, setWishlistItems] = useState(() => {
    const savedWishlist = localStorage.getItem(wishlistKey);

    return savedWishlist ? JSON.parse(savedWishlist) : [];
  });


  useEffect(() => {
    localStorage.setItem(
      wishlistKey,
      JSON.stringify(wishlistItems)
    );
  }, [wishlistItems, wishlistKey]);


  function addToWishlist(product) {
    const existingProduct = wishlistItems.find(
      (item) => item.id === product.id
    );

    if (existingProduct) {
      return;
    } else {
      setWishlistItems([...wishlistItems, product]);
      toast.success("Product Added To Wishlist");
    }
  }


  function removeFromWishlist(id) {
    setWishlistItems(
      wishlistItems.filter((item) => item.id !== id)
    );

    toast.error("Product Removed From Wishlist");
  }


  return (
    <WishlistContext.Provider
      value={{
        wishlistItems,
        setWishlistItems,
        addToWishlist,
        removeFromWishlist,
      }}
    >
      {children}
    </WishlistContext.Provider>
  );
}


function WishlistProvider({ children }) {

  const { currentUser } = useAuth();

  const wishlistKey = currentUser
    ? `kaiva_wishlist_${currentUser.email}`
    : "kaiva_wishlist_guest";

  return (
    <UserWishlistProvider
      key={wishlistKey}
      wishlistKey={wishlistKey}
    >
      {children}
    </UserWishlistProvider>
  );
}


export default WishlistProvider;