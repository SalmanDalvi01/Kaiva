import { StrictMode } from 'react'
import { Toaster } from "react-hot-toast";
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import CartProvider from './context/CartProvider.jsx'
import WishlistProvider from './context/WishlistProvider.jsx'
import OrderProvider from './context/OrderProvider.jsx';
import ProfileProvider from './context/ProfileProvider.jsx';
import { AuthProvider } from './context/AuthContext.jsx';
import App from './App.jsx'
import './index.css'

createRoot(document.getElementById('root')).render(

<BrowserRouter>
  <AuthProvider>
    <CartProvider>
      <WishlistProvider>
        <OrderProvider>
          <ProfileProvider>
            <App />
            <Toaster position="bottom-center"/>
          </ProfileProvider>
        </OrderProvider>
      </WishlistProvider>
    </CartProvider>
  </AuthProvider>
</BrowserRouter>
  
)
