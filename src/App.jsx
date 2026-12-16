import React from 'react'
import {Routes,Route} from 'react-router-dom'
import Home from './pages/Home'
import Login from './pages/Login'
import Cart from './pages/Cart'
import ProductDetails from './pages/ProductDetails'
import Profile from './pages/Profile'
import Register from './pages/Register'
import Wishlist from './pages/Wishlist'
import OrderPage from './pages/OrderPage'
import MyOrders from './pages/MyOrders';
import ProtectedRoutes from "./routes/ProtectedRoutes";

function App() {
  return (
    <>
      <Routes>
      <Route path="/" element={<ProtectedRoutes> <Home /> </ProtectedRoutes>} />
      <Route path="/product/:id" element={<ProtectedRoutes> <ProductDetails /> </ProtectedRoutes>} />
      <Route path="/cart" element={<ProtectedRoutes> <Cart /> </ProtectedRoutes>} />
      <Route path="/wishlist" element={<ProtectedRoutes> <Wishlist /> </ProtectedRoutes>} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/profile" element={<ProtectedRoutes> <Profile /> </ProtectedRoutes>} />
      <Route path="/order" element={<ProtectedRoutes> <OrderPage /> </ProtectedRoutes>} />
      <Route path="/my-orders" element={<ProtectedRoutes> <MyOrders /> </ProtectedRoutes>} />
    </Routes>

    </>
  )
}

export default App
