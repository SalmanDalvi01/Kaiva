import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import styles from "../styles/Register.module.css";
import logo from "../assets/kaiva-logo.png";
import authBg from "../assets/Background.png";
import useAuth from "../context/useAuth";

function Register() {
  const navigate = useNavigate();
  const { register } = useAuth();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  function handleChange(e) {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  }

  function handleSubmit(e) {
    e.preventDefault();

    if (
      !formData.name ||
      !formData.email ||
      !formData.password ||
      !formData.confirmPassword
    ) {
      toast.error("Please fill all fields");
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      toast.error("Passwords do not match");
      return;
    }

    const result = register({
      name: formData.name,
      email: formData.email,
      password: formData.password,
    });

    if (!result.success) {
      toast.error(result.message);
      return;
    }

    toast.success("Registration Successful");

    navigate("/login");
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

        <h1>Create Your Account</h1>

        <p className={styles.subtitle}>Join KAIVA and start shopping today</p>

        <form onSubmit={handleSubmit}>
          <input
            type="text"
            name="name"
            placeholder="Full Name"
            value={formData.name}
            onChange={handleChange}
          />

          <input
            type="email"
            name="email"
            placeholder="Email Address"
            value={formData.email}
            onChange={handleChange}
          />

          <input
            type="password"
            name="password"
            placeholder="Password"
            value={formData.password}
            onChange={handleChange}
          />

          <input
            type="password"
            name="confirmPassword"
            placeholder="Confirm Password"
            value={formData.confirmPassword}
            onChange={handleChange}
          />

          <button type="submit">Create Account →</button>
        </form>

        <p className={styles.authLink}>
          Already have an account? <Link to="/login">Login</Link>
        </p>
      </div>
    </div>
  );
}

export default Register;
