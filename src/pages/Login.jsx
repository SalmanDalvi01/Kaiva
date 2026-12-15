import React, { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import authBg from "../assets/Background.png";
import toast from "react-hot-toast";
import useAuth from "../context/useAuth";
import styles from "../styles/Login.module.css";
import logo from "../assets/kaiva-logo.png";

function Login() {

  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const from = location.state?.from?.pathname || "/";

  function handleSubmit(e) {
    e.preventDefault();

    if (!email || !password) {
      toast.error("Please fill all fields");
      return;
    }

    const result = login(email, password);

    if (!result.success) {
      toast.error(result.message);
      return;
    }

    toast.success("Login Successful");

    navigate(from, { replace: true });
  }


  return (
  <div
    className={styles.authPage}
    style={{
      backgroundImage: `url(${authBg})`,
    }}
  >
    <div className={styles.authCard}>

      <div className={styles.logoContainer}>
        <img src={logo} alt="KAIVA" />
        <h2>KAIVA</h2>
      </div>

      <h1>Welcome Back 👋</h1>

      <p className={styles.subtitle}>
        Login to continue your shopping journey
      </p>

      <form onSubmit={handleSubmit}>

        <input
          type="email"
          placeholder="Email Address"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button type="submit">
          Login →
        </button>

      </form>

      <p className={styles.authLink}>
        Don't have an account?{" "}
        <Link to="/register">
          Register
        </Link>
      </p>

    </div>
  </div>
);
}

export default Login;