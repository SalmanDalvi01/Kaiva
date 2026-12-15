import React from "react";
import styles from "../styles/Navbar.module.css";
import logo from "../assets/kaiva-logo.png";
import { Navigate, NavLink, useNavigate } from "react-router-dom";
import useAuth from "../context/useAuth";
import { useState } from "react";

function Navbar({ showLinks = true }) {
  const [searchPage, setSearchPage] = useState("");
  const navigate = useNavigate();
  const { isAuthenticated } = useAuth();
  const pages = {home: "/",wishlist: "/wishlist",cart: "/cart",order: "/order",profile: "/profile",};

  return (
    <nav className={styles.navbar}>
      <div className={styles.logo}>
        <NavLink to="/" className={styles.logo}>
          <img src={logo} alt="Kaiva Logo" />
          <h2>KAIVA</h2>
        </NavLink>
      </div>

      {showLinks && (
        <ul className={styles.navLinks}>
          <li>
            <NavLink to="/">Home</NavLink>
          </li>

          <li>
            <a
              href="#"
              onClick={() => {
                document.getElementById("products")?.scrollIntoView({
                  behavior: "smooth",
                });
              }}
            >
              Products
            </a>
          </li>

          <li>
            <NavLink to="/wishlist">Wishlist</NavLink>
          </li>

          <li>
            <NavLink to="/cart">Cart</NavLink>
          </li>
        </ul>
      )}

      <div className={styles.navActions}>
        <input
          type="text"
          placeholder="Search products..."
          onChange={(e) => setSearchPage(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              navigate(pages[searchPage.toLowerCase()]);
            }
          }}
        />

        <button>
          <i className="fa-solid fa-moon"></i>
        </button>

        {isAuthenticated ? (
          <div>
            <NavLink to="/profile" className={styles.profileLink}>
              <i className="fa-solid fa-circle-user"></i>
            </NavLink>
          </div>
        ) : (
          <div>
            <NavLink
              to={isAuthenticated ? "/profile" : "/login"}
              className={styles.profileLink}
            >
              <i className="fa-solid fa-circle-user"></i>
            </NavLink>
          </div>
        )}
      </div>
    </nav>
  );
}

export default Navbar;
