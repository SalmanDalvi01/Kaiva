import React from 'react'
import { useState } from 'react'
import toast from "react-hot-toast";
import WishlistContext from './WishlistContext'

function WishlistProvider({children}) {

    const [wishlistItems, setWishlistItems] = useState([]);

    function addToWishlist(product)
    {
        const existingProduct = wishlistItems.find((item) => 
            item.id === product.id
        );

        if(existingProduct)
        {
            return
        }
        else
        {
            setWishlistItems([...wishlistItems,product])
             toast.success("Product Added To Wishlist");
        }
    }

    function removeFromWishlist(id)
    {
        setWishlistItems(wishlistItems.filter((item) => 
        item.id !== id
        ))

        toast.error("Product Removed From Wishlist");
    }
    
  return (
    <>
      <WishlistContext.Provider value={{wishlistItems , setWishlistItems , addToWishlist , removeFromWishlist}}>
        {children}
      </WishlistContext.Provider>
    </>
  )
}

export default WishlistProvider
