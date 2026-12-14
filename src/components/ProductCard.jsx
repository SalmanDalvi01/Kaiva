import React from 'react'
import { useNavigate } from 'react-router-dom'
import { useContext } from 'react';
import { IoHeartOutline , IoHeart } from "react-icons/io5";
import WishlistContext from '../context/WishlistContext';
import CartContext from "../context/CartContext";
import { getDisplayPrice } from "../utils/priceFormatter";
import styles from "../styles/ProductCard.module.css";

function ProductCard({product}) {

  const navigate = useNavigate();
  const {wishlistItems, addToWishlist , removeFromWishlist} = useContext(WishlistContext);
  const { addToCart } = useContext(CartContext);

  const isWishlisted = wishlistItems.some((item) => item.id === product.id)



  return (
    <>
      <div className={styles.card}  onClick={() => navigate(`/product/${product.id}`)}>

      <div className={styles.imageContainer}>
        {
          isWishlisted ? (
            <IoHeart size={25} 
            color='red'
            className={styles.heart}
            onClick={(e) => {
              e.stopPropagation();
              removeFromWishlist(product.id);
            } }/>
          ) : (
            <IoHeartOutline size={25} className={styles.heartOutline}
            onClick={(e) => {
              e.stopPropagation();
              addToWishlist(product)
            }}
            />
          )
        }

        <img
        className={styles.productImage}
        src={product.thumbnail}
        alt={product.title}
        />
      </div>
      

      <h3 className={styles.title}>{product.title}</h3>
      <p className={styles.category}>{product.category}</p>
      <p className={styles.price}>₹ {getDisplayPrice(product).toLocaleString("en-IN")}</p>
      <p className={styles.rating}>⭐ {product.rating}</p>

      <button className={styles.button} onClick={(e) => { 
        e.stopPropagation();
        addToCart(product, 1);}}
        >Add To Cart</button>
      
      </div>
      
    </>
  )
}

export default ProductCard
