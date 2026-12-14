import React from 'react'
import style from "../styles/Features.module.css";

function Features() {
  return (
    <section className={style.features}>

      <div className={style.featureCard}>
        <i className="fa-solid fa-truck"></i>

        <div className={style.featureContent}>
          <h4>Free Delivery</h4>
          <p>On all orders</p>
        </div>
      </div>

      <div className={style.featureCard}>
        <i className="fa-solid fa-shield-halved"></i>

        <div className={style.featureContent}>
          <h4>Secure Payments</h4>
          <p>100% safe</p>
        </div>
      </div>

      <div className={style.featureCard}>
        <i className="fa-solid fa-headset"></i>

        <div className={style.featureContent}>
          <h4>24/7 Support</h4>
          <p>Always here</p>
        </div>
      </div>

      <div className={style.featureCard}>
        <i className="fa-solid fa-arrow-rotate-left"></i>

        <div className={style.featureContent}>
          <h4>Easy Returns</h4>
          <p>7-day policy</p>
        </div>
      </div>

    </section>
  )
}

export default Features