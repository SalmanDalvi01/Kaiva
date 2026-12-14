import React, { useMemo, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import {FaCheck,FaBox,FaRupeeSign,FaCalendarAlt,FaCreditCard,FaTruck,FaEye,} from "react-icons/fa";
import Navbar from "../components/Navbar";
import style from "../styles/OrderPage.module.css";
import { useContext } from "react";
import OrderContext from "../context/OrderContext";

function OrderPage() {
  const [showOrder, setShowOrder] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const { cartItems = [], totalPrice = 0 } = location.state || {};
  const { addOrder } = useContext(OrderContext);

  const orderNumber = useMemo(() => {
    return `#KA-${Math.floor(1000 + Math.random() * 9000)}`;
  }, []);

  const deliveryMessages = [
    "Your order will be delivered within 2-3 business days.",
    "Expected delivery within 3-5 business days.",
    "Package arrives in 2-4 business days.",
    "Fast delivery expected within 4-6 business days.",
    "Your items are being prepared for shipment.",
    "Delivery scheduled within the next few days.",
  ];

  const randomMessage = useMemo(() => {
    return deliveryMessages[
      Math.floor(Math.random() * deliveryMessages.length)
    ];
  }, []);

  return (
    <>
      <Navbar />

      <div className={style.orderContainer}>
        <div className={style.orderCard}>
          <div className={style.successIcon}>
            <FaCheck />
          </div>

          <h1>Order Placed Successfully!</h1>

          <p>Thank you for shopping with KAIVA. Your order has been placed.</p>

          <div className={style.summaryGrid}>
            <div>
              <FaBox />
              <h4>Order Number</h4>
              <p>{orderNumber}</p>
            </div>

            <div>
              <FaBox />
              <h4>Total Items</h4>
              <p>{cartItems.length}</p>
            </div>

            <div>
              <FaRupeeSign />
              <h4>Total Amount</h4>
              <p>₹{totalPrice}</p>
            </div>

            <div>
              <FaCalendarAlt />
              <h4>Delivery Estimate</h4>
              <p>2-5 Days</p>
            </div>

            <div>
              <FaCreditCard />
              <h4>Payment Status</h4>
              <p>Paid ✅</p>
            </div>
          </div>

          <div className={style.deliveryBanner}>
            <FaTruck />
            <span>{randomMessage}</span>
          </div>

          <button
            className={style.viewOrderBtn}
            onClick={() => setShowOrder(!showOrder)}
          >
            <FaEye />
            {showOrder ? "Hide Order" : "View Order"}
          </button>

          <div
            className={`${style.productsSection} ${showOrder ? style.show : style.hide}`}
          >
            <h2>Ordered Products</h2>

            {cartItems.map((item) => (
              <div key={item.id} className={style.productCard}>
                <img src={item.thumbnail} alt={item.title} />

                <div>
                  <h3>{item.title}</h3>

                  <p>{item.category}</p>
                </div>

                <span>Qty: {item.quantity}</span>
              </div>
            ))}
          </div>

          <button className={style.continueBtn} onClick={() => navigate("/")}>
            Continue Shopping
          </button>
        </div>
      </div>
    </>
  );
}

export default OrderPage;
