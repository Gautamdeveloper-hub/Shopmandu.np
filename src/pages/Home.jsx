import styles from "./Home.module.css"
import {Link} from "react-router-dom"
const Home = () => {
  return (
    <div className={styles.container}>
      <h2 className={styles.title}>Natural Food Is Always Healthy</h2>
      <button type="button" className={styles.btn}> <Link to="/shop">Shop</Link></button>
      <button className={styles.btn1}> <Link to="/contact"> Contact Us</Link></button>

      
    </div>
  )
}

export default Home
