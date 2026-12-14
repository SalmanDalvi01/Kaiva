import style from "../styles/LoadingState.module.css";
import Navbar from "./Navbar";

function LoadingState() {
  return (
   <>
   <Navbar showLinks={false}/>
    <div className={style.loadingContainer}>
      <div className={style.loadingContent}>

        <h2>Loading Products...</h2>

        <p>
          Please wait while we fetch the latest products.
        </p>

        <div className={style.skeletonGrid}>

          {[...Array(6)].map((_, index) => (
            <div className={style.skeletonCard} key={index}>

              <div className={style.skeletonImage}></div>

              <div className={style.skeletonTitle}></div>

              <div className={style.skeletonCategory}></div>

              <div className={style.skeletonPrice}></div>

            </div>
          ))}

        </div>

      </div>
    </div>
   </>
  );
}

export default LoadingState;