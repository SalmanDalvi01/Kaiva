import React from "react";
import { useContext } from "react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "../components/Navbar";
import OrderContext from "../context/OrderContext";
import style from "../styles/MyOrders.module.css";

function MyOrders() {
  const { orders, removeOrder, clearOrders } = useContext(OrderContext);
  const [openOrder, setOpenOrder] = useState(null);
  const navigate = useNavigate();

  if (orders.length === 0) {
    return (
      <>
        <Navbar />

        <div className={style.container}>
          <div className={style.emptyState}>
            <h1>No Orders Yet 📦</h1>

            <p>
              You haven't placed any orders yet. Start shopping and your orders
              will appear here.
            </p>

            <button className={style.shopBtn} onClick={() => navigate("/")}>
              Continue Shopping →
            </button>
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      <Navbar />

      <div className={style.container}>
        <h1 className={style.heading}>My Orders</h1>

        {orders.map((order, index) => (
          <div key={index} className={style.orderCard}>
            
            <h3>{order.orderNumber || `Order #${index + 1}`}</h3>

            <div className={style.orderInfo}>
              <p>Total Items: {order.cartItems.length}</p>
              <p>Total Price: ₹{order.totalPrice}</p>
              <p>Date: {order.date || "Older Order"}</p>
            </div>

            <button
              className={style.viewBtn}
              onClick={() => setOpenOrder(openOrder === index ? null : index)}
            >
              {openOrder === index ? "Hide Products" : "View Products"}
            </button>

            <button
              className={style.deleteBtn}
              onClick={() => removeOrder(index)}
            >
              Delete Order
            </button>

            <hr />

            {openOrder === index && (
              <>
                {order.cartItems.map((item) => (
                  <div key={item.id} className={style.productCard}>
                    <img src={item.thumbnail} alt={item.title} width="80" />

                    <div className={style.productInfo}>
                      <h4>{item.title}</h4>
                      <p>Category: {item.category}</p>
                      <p>Quantity: {item.quantity}</p>
                    </div>
                  </div>
                ))}
              </>
            )}

            <div className={style.orderActions}>
              <button className={style.deleteBtn} onClick={clearOrders}>
                Clear All Orders
              </button>

              <button className={style.shopBtn} onClick={() => navigate("/")}>
                Continue Shopping →
              </button>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}

export default MyOrders;
