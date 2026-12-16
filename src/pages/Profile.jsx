import React, {useContext,useState,useRef,} from "react";
import { useNavigate } from "react-router-dom";
import {FaUserCircle,FaUser,FaClipboardList,FaHeart,FaShoppingCart,FaSignOutAlt,FaEdit,FaSave,} from "react-icons/fa";
import Navbar from "../components/Navbar";
import CartContext from "../context/CartContext";
import WishlistContext from "../context/WishlistContext";
import OrderContext from "../context/OrderContext";
import ProfileContext from "../context/ProfileContext";
import toast from "react-hot-toast";
import useAuth from "../context/useAuth";
import style from "../styles/Profile.module.css";

function Profile() {
  const navigate = useNavigate();

  const { currentUser, logout } = useAuth();
  const { cartItems } = useContext(CartContext);
  const { wishlistItems } = useContext(WishlistContext);
  const [isEditing, setIsEditing] = useState(false);
  const fileInputRef = useRef(null);
  const { orders } = useContext(OrderContext);
  const { profileData, setProfileData, profileImage, setProfileImage} = useContext(ProfileContext);

  

  const handleChange = (e) => {
    setProfileData({
      ...profileData,
      [e.target.name]: e.target.value,
    });
  };

  const handleLogout = () => {
    logout();
    toast.success("Logged Out Successfully");
    navigate("/login");
  };

  
  const handleImageChange = (e) => {
    const file = e.target.files[0];

    if(!file) return 

    const reader = new FileReader();

    reader.onloadend = () => {
      setProfileImage(reader.result);
    }

     reader.readAsDataURL(file);
  };

  return (
    <>
      <Navbar />

      <div className={style.profileContainer}>
        <div className={style.profileWrapper}>

          <div className={style.sidebar}>
            <button className={style.activeMenu}>
              <FaUser />
              My Profile
            </button>

            <button
              onClick={() => navigate("/my-orders")}
              className={style.menuBtn}
            >
              <FaClipboardList />
              My Orders
            </button>

            <button
              onClick={() => navigate("/wishlist")}
              className={style.menuBtn}
            >
              <FaHeart />
              My Wishlist
            </button>

            <button
              onClick={() => navigate("/cart")}
              className={style.menuBtn}
            >
              <FaShoppingCart />
              My Cart
            </button>

            <button
            className={style.logoutBtn}
            onClick={handleLogout}>
              <FaSignOutAlt />
              Logout
            </button>

          </div>


          <div className={style.profileContent}>

            <div className={style.profileHeader}>

              <div className={style.profileLeft}>

                <div
                  className={style.imageWrapper}
                  onClick={() =>
                    fileInputRef.current.click()
                  }
                >
                  {profileImage ? (
                    <img
                      src={profileImage}
                      alt="Profile"
                      className={
                        style.profileImage
                      }
                    />
                  ) : (
                    <FaUserCircle
                      className={
                        style.defaultProfile
                      }
                    />
                  )}

                  <input
                    type="file"
                    accept="image/*"
                    hidden
                    ref={fileInputRef}
                    onChange={
                      handleImageChange
                    }
                  />
                </div>

                <div>
                 <h2>
                  {currentUser?.name}
                </h2>
                
                <p>
                  {currentUser?.email}
                </p>

                </div>

              </div>

            </div>


            <div className={style.infoCard}>

              <div className={style.infoRow}>
                <span>Name :</span>

                {isEditing ? (
                  <input
                    type="text"
                    name="name"
                    value={profileData.name}
                    onChange={
                      handleChange
                    }
                  />
                ) : (
                  <p>
                    {currentUser?.name}
                  </p>
                )}
              </div>

              <div className={style.infoRow}>
                <span>Email :</span>

                {isEditing ? (
                  <input
                    type="email"
                    name="email"
                    value={profileData.email}
                    onChange={
                      handleChange
                    }
                  />
                ) : (
                  <p>
                    {currentUser?.email}
                  </p>
                )}
              </div>

              <div className={style.infoRow}>
                <span>
                  Member Since :
                </span>

                <p>Jan 2025</p>
              </div>

            </div>


            <div className={style.statsGrid}>

              <div className={style.statCard}>
                <h3>{orders.length}</h3>
                <p>Orders</p>
              </div>

              <div className={style.statCard}>
                <h3>
                  {
                    wishlistItems.length
                  }
                </h3>

                <p>Wishlist</p>
              </div>

              <div className={style.statCard}>
                <h3>
                  {cartItems.length}
                </h3>

                <p>Cart Items</p>
              </div>

            </div>

            <div className={style.profileFooter}>
              <p>
                Manage your account
                information and
                preferences.
              </p>
            </div>

          </div>

        </div>
      </div>
    </>
  );
}

export default Profile;