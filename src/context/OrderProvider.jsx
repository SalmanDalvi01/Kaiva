import { useState , useEffect } from "react";
import OrderContext from "./OrderContext";

function OrderProvider({ children }) {

  const [orders, setOrders] = useState(() => {
  const savedOrders = localStorage.getItem("kaiva_orders");

  return savedOrders ? JSON.parse(savedOrders) : [];
});

  const addOrder = (orderData) => {
    setOrders((prevOrders) => [
      ...prevOrders,
      orderData,
    ]);
  };

  useEffect(() => {
  localStorage.setItem(
    "kaiva_orders",
    JSON.stringify(orders)
  );
}, [orders]);

  return (
    <OrderContext.Provider
      value={{
        orders,
        addOrder,
      }}
    >
      {children}
    </OrderContext.Provider>
  );
}

export default OrderProvider;