import style from '../styles/Hero.module.css';
import React from 'react'

function Hero() {
  return (
    <>
      <section>

        <div className={style.hero}>

            <h1 className={style.heroTitle}>
                Smarter Tech
                <br />
                Brighter Life
            </h1>

            <p className={style.heroDesc}>
                Discover smartphones, laptops, tablets
                <br />
                and accessories at the best prices.
            </p>

            <button className={style.heroBtn} 
            onClick={() => {
              document.getElementById("categories") ?.scrollIntoView({
                behavior: "smooth"
              })
            }}>
                Shop Now
            </button>
            
        </div>

      </section>
    </>
  )
}

export default Hero
