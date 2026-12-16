import style from "../styles/Footer.module.css";
import instagram from '../assets/instagram-icon.svg'
import github from '../assets/github-icon.svg'
import linkdin from '../assets/linkdin-icon.svg'
import kaiva from "../assets/kaiva-logo.png"
import React from "react";

function Footer() {
  return (
    <>
      <footer className={style.footer}>
        <div className={style.footerContainer}>

          <div className={style.brandSection}>

            <div className={style.brandHeader}>
              <img src={kaiva} alt="kaiva" className={style.logo} />
              <h2> KAIVA</h2>
            </div>
            <p>
              Smart Tech, Better Choice
            </p>
          </div>

          <div className={style.footerLinks}>
            <div>
              <h3>Quick Links</h3>
              <p>Home</p>
              <p>Shop</p>
              <p>About Us</p>
              <p>Contact</p>
            </div>

            <div>
              <h3>Customer Care</h3>
              <p>Help Center</p>
              <p>Track Order</p>
              <p>Returns</p>
              <p>FAQ</p>
            </div>

            <div>
              <h3>Legal</h3>
              <p>Privacy Policy</p>
              <p>Terms of Service</p>
              <p>Refund Policy</p>
            </div>

            <div>
              <h3>Follow Us</h3>

              <div className={style.socialIcons}>
                <a href="https://www.instagram.com/dalvisalman1/" target="_blank"> <img src={instagram} alt="instagram" /></a>
                <a href="https://github.com/SalmanDalvi01" target="_blank"> <img src={github} alt="github" /></a>
                <a href="https://www.linkedin.com/in/salman-dalvi-a25180456/" target="_blank"> <img src={linkdin} alt="linkdin" /></a>
              </div>
              
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}

export default Footer;
