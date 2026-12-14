import style from "../styles/NotFoundState.module.css";
import Navbar from "./Navbar";
import box from "../assets/NotFoundIcon.png"


function NotFoundState({onClearFilters}) {
  return (
   <>
   <Navbar showLinks={false}/>
    <div className={style.notFoundContainer}>
      <div className={style.notFoundContent}>

        <img src={box} alt="box" />
        <h2>No Products Found</h2>

        <p>
          We couldn't find any products matching your search or filter criteria.
          Try adjusting your filters and search again.
        </p>

       
        <button onClick={onClearFilters}>Clear Filter</button>

         <p className={style.subText}>
            Try a different keyword or adjust your filters.
        </p>


      </div>
    </div>
   </>
  );
}

export default NotFoundState;