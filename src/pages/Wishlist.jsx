import style from "../styles/Wishlist.module.css";
import Navbar from "../components/Navbar";
import { useContext } from "react";
import WishlistContext from "../context/WishlistContext";
import { useNavigate } from "react-router-dom";
import { FaHeart } from "react-icons/fa";
import CartContext from "../context/CartContext";
import { getDisplayPrice } from "../utils/priceFormatter";

function Wishlist() {
  const { wishlistItems, removeFromWishlist } = useContext(WishlistContext);
  const { addToCart } = useContext(CartContext);

  const navigate = useNavigate();



if (wishlistItems.length === 0) {
  return (
    <>
      <Navbar />

      <div className={style.wishlistContainer}>
        <div className={style.emptyWishlist}>
          <div className={style.emptyHeart}>
            <FaHeart />
          </div>

          <h2>Your Wishlist is Empty</h2>

          <p>
            Save products you love and they will
            appear here for future shopping.
          </p>

          <button
            className={style.shopBtn}
            onClick={() => navigate("/")}
          >
            Continue Shopping
          </button>
        </div>
      </div>
    </>
  );
}

  return (
    <>
      <Navbar />

      <div className={style.wishlistContainer}>
        <div className={style.header}>
          <h1>
            My Wishlist ({wishlistItems.length})
          </h1>

          <p onClick={() => navigate("/")}>
            Back to Shop →
          </p>
        </div>

        <div className={style.wishlistWrapper}>
          {wishlistItems.map((item) => (
            <div
              className={style.wishlistCard}
              key={item.id}
            >
              <div className={style.imageContainer}>
                <img
                  src={item.thumbnail}
                  alt={item.title}
                  className={style.productImage}
                />
              </div>

              <div className={style.productInfo}>
                <span className={style.heart}>
                  ❤️
                </span>

                <h3>{item.title}</h3>

                <p>{item.category}</p>

                <h4>₹{getDisplayPrice(item).toLocaleString("en-IN")}</h4>

                <div className={style.buttonGroup}>
                  <button className={style.cartBtn} onClick={() => addToCart(item , 1)}>
                    Add To Cart
                  </button>

                  <button
                    className={style.removeBtn}
                    onClick={() =>
                      removeFromWishlist(item.id)}
                  >
                    Remove
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className={style.saveBanner}>
          <div className={style.bannerContent}>
            <div className={style.heartIcon}>
              <FaHeart />
            </div>

            <div className={style.bannerText}>
              <h3>
                Save products for later
              </h3>

              <p>
                Your wishlist will be here
                for future shopping.
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Wishlist;