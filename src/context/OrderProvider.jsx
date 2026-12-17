import { useState, useEffect } from "react";
import OrderContext from "./OrderContext";
import useAuth from "./useAuth";


function UserOrdersProvider({ children, ordersKey }) {

  const [orders, setOrders] = useState(() => {
    const savedOrders = localStorage.getItem(ordersKey);

    return savedOrders ? JSON.parse(savedOrders) : [];
  });


  useEffect(() => {
    localStorage.setItem(
      ordersKey,
      JSON.stringify(orders)
    );
  }, [orders, ordersKey]);


  const addOrder = (orderData) => {
    setOrders((prevOrders) => [
      ...prevOrders,
      orderData,
    ]);
  };


  const removeOrder = (indexToRemove) => {
    setOrders((prevOrders) =>
      prevOrders.filter(
        (_, index) => index !== indexToRemove
      )
    );
  };


  const clearOrders = () => {
    setOrders([]);
  };


  return (
    <OrderContext.Provider
      value={{
        orders,
        addOrder,
        removeOrder,
        clearOrders,
      }}
    >
      {children}
    </OrderContext.Provider>
  );
}


function OrderProvider({ children }) {

  const { currentUser } = useAuth();

  const ordersKey = currentUser
    ? `kaiva_orders_${currentUser.email}`
    : "kaiva_orders_guest";


  return (
    <UserOrdersProvider
      key={ordersKey}
      ordersKey={ordersKey}
    >
      {children}
    </UserOrdersProvider>
  );
}


export default OrderProvider;