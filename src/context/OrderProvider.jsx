import { useState , useEffect } from "react";
import OrderContext from "./OrderContext";
import useAuth from "./useAuth";

function OrderProvider({ children }) {

  const { currentUser } = useAuth();
  
  const ordersKey = currentUser
  ? `kaiva_orders_${currentUser.email}`
  : "kaiva_orders_guest";

  const [orders, setOrders] = useState([]);

  useEffect(() => {
  const savedOrders = localStorage.getItem(ordersKey);

  setOrders(
    savedOrders ? JSON.parse(savedOrders) : []
  );
}, [ordersKey]);


  const addOrder = (orderData) => {
    setOrders((prevOrders) => [
      ...prevOrders,
      orderData,
    ]);
  };

  const removeOrder = (indexToRemove) => {
  setOrders(
    orders.filter(
      (_, index) => index !== indexToRemove
    )
  );
};

const clearOrders = () => {
  setOrders([]);
};

  useEffect(() => {
  localStorage.setItem(
    ordersKey,
    JSON.stringify(orders)
  );
}, [orders,ordersKey]);

  return (
    <OrderContext.Provider
      value={{
        orders,
        addOrder,
        removeOrder,
        clearOrders
      }}
    >
      {children}
    </OrderContext.Provider>
  );
}

export default OrderProvider;