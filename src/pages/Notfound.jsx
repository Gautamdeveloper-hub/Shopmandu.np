import { Link } from "react-router-dom";
import styles from "./Notfound.module.css";
const Notfound = () => {
  return (
    <div className={` ${styles.container} bg-amber-100 w-[40vh] rounded-2xl `}>
      <h3 className={`${styles.title} text-center font-semibold `}>
        404-Page Not Found
      </h3>

      <p className={styles.subtitle}>
        Oops! The page you're looking for doesn't exist.
      </p>

      <button className={styles.btn}>
        <Link to="/" className={styles.a}>
          Return to home
        </Link>
      </button>
    </div>
  );
};

export default Notfound;
