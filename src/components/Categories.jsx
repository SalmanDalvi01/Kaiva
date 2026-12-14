import React from 'react'
import style from "../styles/Categories.module.css"
import smartphone from '../assets/Categories/Phone.png'
import laptop from "../assets/Categories/Laptop.png"
import tablet from "../assets/Categories/Tablet.png"
import earbuds from "../assets/Categories/Earbuds.png"


function Categories({ onCategoryClick }) {
  return (
    <>
      <section className={style.categories}>

        <h2 className={style.sectionTitle}>
            Shop By Category
        </h2>
        
        <div className={style.categoryGrid}>
            
            <div className={style.categoryCard} onClick={() => onCategoryClick("smartphones")}>
              <img src={smartphone} alt="smartphone.png" className={style.smartphoneImg} />
              <p>Smartphones</p>
            </div>
            
            <div className={style.categoryCard} onClick={() => onCategoryClick("laptop")}>
              <img src={laptop} alt="laptop.png"  className={style.laptopImg}/> 
              <p>Laptops</p>
            </div>
            
            <div className={style.categoryCard} onClick={() => onCategoryClick("tablet")}>
              <img src={tablet} alt="tablet.png" className={style.tabletImg}/> 
              <p>Tablets</p> 
            </div>
            
            <div className={style.categoryCard} onClick={() => onCategoryClick("mobile-accessories")}>
              <img src={earbuds} alt="earbud.png" className={style.accessoriesImg} /> 
              <p>Accessories</p> 
            </div>
            
        </div>

      </section>
    </>
  )
}

export default Categories
