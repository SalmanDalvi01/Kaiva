import React from "react";
import { useContext } from "react";
import CartContext from "../context/CartContext";
import Navbar from "../components/Navbar";
import { useNavigate } from "react-router-dom";
import {
  FaTrash,
  FaShieldAlt,
  FaTruck,
  FaCreditCard,
  FaUndo,
  FaShoppingCart,
} from "react-icons/fa";
import OrderContext from "../context/OrderContext";
import { getDisplayPrice } from "../utils/priceFormatter";
import { sendOrderEmail } from "../utils/sendOrderEmail";
import style from "../styles/Cart.module.css";

function Cart() {

  const { cartItems, removeFromCart,setCartItems ,increaseQuantity, decreaseQuantity } =
    useContext(CartContext);
  const { addOrder } = useContext(OrderContext);

  const navigate = useNavigate();

  const TotalPrice = cartItems.reduce((total, item) => {
    return total + getDisplayPrice(item) * item.quantity;
  }, 0);

  const currentUser = JSON.parse(localStorage.getItem("kaiva_current_user"));

  const customerEmail = currentUser?.email;

  if (cartItems.length === 0) {
    return (
      <>
        <Navbar />

        <div className={style.cartContainer}>
          <div className={style.cartCardContainer}>
            <div className={style.header}>
              <h1>Your Cart</h1>

              <p onClick={() => navigate("/")}>Continue Shopping →</p>
            </div>

            <div className={style.emptyCartCard}>
              <div className={style.emptyCart}>
                <div className={style.emptyCartIcon}>
                  <FaShoppingCart />
                </div>

                <h2>Your Cart Is Empty</h2>

                <p>
                  Looks like you haven't added any products to your cart yet.
                  Start shopping and discover amazing products!
                </p>

                <button className={style.shopBtn} onClick={() => navigate("/")}>
                  Start Shopping →
                </button>
              </div>
            </div>

            <div className={style.secureCard}>
              <FaShieldAlt />

              <div>
                <h4>Why Shop With Us?</h4>

                <p>Your shopping experience is our priority.</p>
              </div>
            </div>

            <div className={style.features}>
              <div className={style.featureCard}>
                <FaTruck className={style.featureIcon} />

                <h5>Free Delivery</h5>

                <p>2-5 business days</p>
              </div>

              <div className={style.featureCard}>
                <FaCreditCard className={style.featureIcon} />

                <h5>Secure Payments</h5>

                <p>100% safe</p>
              </div>

              <div className={style.featureCard}>
                <FaUndo className={style.featureIcon} />

                <h5>Easy Returns</h5>

                <p>7 day policy</p>
              </div>
            </div>
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      <Navbar />

      <div className={style.cartContainer}>
        <div className={style.cartCardContainer}>
          <div className={style.header}>
            <h1>Your Cart ({cartItems.length})</h1>

            <p onClick={() => navigate("/")}>Continue Shopping →</p>
          </div>

          <div className={style.cartWrapper}>
            {cartItems.map((item) => (
              <div className={style.cartCard} key={item.id}>
                <div className={style.imageContainer}>
                  <img
                    src={item.thumbnail}
                    alt={item.title}
                    className={style.productImage}
                  />
                </div>

                <div className={style.cartInfo}>
                  <div className={style.productDetails}>
                    <h3>{item.title}</h3>

                    <p>{item.category}</p>
                  </div>

                  <div className={style.priceSection}>
                    ₹{getDisplayPrice(item).toLocaleString("en-IN")}
                  </div>

                  <div className={style.quantityControls}>
                    <button onClick={() => decreaseQuantity(item.id)}>-</button>

                    <span>{item.quantity}</span>

                    <button onClick={() => increaseQuantity(item.id)}>+</button>
                  </div>

                  <button
                    className={style.deleteBtn}
                    onClick={() => removeFromCart(item.id)}
                  >
                    <FaTrash />
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className={style.summaryCard}>
            <h2>Order Summary</h2>

            <div className={style.summaryRow}>
              <span>Items ({cartItems.length})</span>

              <span>₹{TotalPrice.toLocaleString("en-IN")}</span>
            </div>

            <div className={style.summaryRow}>
              <span>Shipping</span>

              <span>Free</span>
            </div>

            <div className={style.totalRow}>
              <span>Total</span>

              <span>₹{TotalPrice.toFixed(2)}</span>
            </div>

            <button
              className={style.checkoutBtn}
              onClick={async () => {

                const purchasedItems = cartItems.map((items) => ({...items}));

                const orderNumber = `KA-${crypto.randomUUID().slice(0, 8).toUpperCase()}`;

                addOrder({
                  cartItems: purchasedItems,
                  totalPrice: TotalPrice,
                  orderNumber,
                  date: new Date().toLocaleDateString("en-IN"),
                });

                setCartItems([]);

                navigate("/order", {
                  state: {
                    cartItems: purchasedItems,
                    totalPrice: TotalPrice,
                    orderNumber,
                  },
                });

                await sendOrderEmail(
                  customerEmail,
                  orderNumber,
                  purchasedItems,
                  TotalPrice,
                );
              }}
            >
              Proceed to Checkout →
            </button>
          </div>

          <div className={style.secureCard}>
            <FaShieldAlt />

            <div>
              <h4>Secure Checkout</h4>

              <p>Your information is safe with us</p>
            </div>
          </div>

          <div className={style.features}>
            <div className={style.featureCard}>
              <FaTruck className={style.featureIcon} />

              <h5>Free Delivery</h5>

              <p>2-5 business days</p>
            </div>

            <div className={style.featureCard}>
              <FaCreditCard className={style.featureIcon} />

              <h5>Secure Payments</h5>

              <p>100% safe</p>
            </div>

            <div className={style.featureCard}>
              <FaUndo className={style.featureIcon} />

              <h5>Easy Returns</h5>

              <p>7 day policy</p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Cart;
