import style from "../styles/ErrorState.module.css";
import Navbar from "./Navbar";

function ErrorState({onRetry}) {
  return (
    <>
    <Navbar  showLinks={false}/>
    <div className={style.errorContainer}>
      <div className={style.errorContent}>

        <i className="fa-solid fa-triangle-exclamation"></i>

        <h2>Failed to Load Products</h2>

        <p>
           We couldn't load the products at the moment.
           Please check your internet connection and try again. If the issue persists,
           please refresh the page and try once more.
        </p>

        <button onClick={onRetry}>Retry</button>
      </div>
    </div>
    </>
  );
}

export default ErrorState;