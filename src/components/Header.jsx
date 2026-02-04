import logo from "../assets/LOGO.png";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"; 
import { faEnvelope } from "@fortawesome/free-solid-svg-icons";
import { faLocationDot } from "@fortawesome/free-solid-svg-icons";
import { faFacebook } from "@fortawesome/free-brands-svg-icons";
import { faInstagram } from "@fortawesome/free-brands-svg-icons";
import { faLinkedin } from "@fortawesome/free-brands-svg-icons";
import { faTwitter } from "@fortawesome/free-brands-svg-icons";
import { faUserAlt } from "@fortawesome/free-solid-svg-icons";
import { faBriefcase } from "@fortawesome/free-solid-svg-icons";
import Login from "../Auth/Login"

import styles from "./Header.module.css"
import { Link } from "react-router-dom";

const Header = () => {
  return (
    <>
      <div className={styles.icon}>
        <FontAwesomeIcon icon={faLocationDot} />
        <span>Kathmandu Nepal</span>
        <FontAwesomeIcon icon={faEnvelope} />
        <span> info@example.com</span>
        <span className={styles.span}>
          {" "}
          Follow Us:
          <Link to="https://www.facebook.com/">
            <FontAwesomeIcon icon={faFacebook} style={{ fontSize: "18px" }} />
          </Link>
          <Link to="https://www.facebook.com/">
            <FontAwesomeIcon
              icon={faInstagram}
              style={{ fontSize: "18px" }}
            />{" "}
          </Link>{" "}
          <Link to="https://www.facebook.com/">
            {" "}
            <FontAwesomeIcon
              icon={faLinkedin}
              style={{ fontSize: "18px" }}
            />{" "}
          </Link>{" "}
          <Link to="https://www.facebook.com/">
            {" "}
            <FontAwesomeIcon icon={faTwitter} style={{ fontSize: "18px" }} />
          </Link>{" "}
        </span>
      </div>

      <header className={styles.Header}>
        <img src={logo} alt="shopmandu images" className={styles.logo} />
        <nav>
          <Link to="/" className={styles.a}>
            Home
          </Link>
          <Link to="/shop" className={styles.a}>
            Shop
          </Link>
          <Link to="/offers" className={styles.a}>
            Offers
          </Link>
          <Link to="/cart" className={styles.a}>
            Cart
          </Link>
          <Link to="/about" className={styles.a}>
            About Us
          </Link>
          <Link to="/contact" className={styles.a}>
            Contact
          </Link>
        </nav>

        <button className={styles.btn}>
      < Link to="/login"> <FontAwesomeIcon icon={faUserAlt} style={{ fontSize: "18px",  }} /> </Link>
      
          <FontAwesomeIcon icon={faBriefcase} style={{ fontSize: "18px" }} />
        </button>

        {/* <Link to="/cart">
          {" "}
          <FontAwesomeIcon icon={briefcase} style={{ fontSize: "18px" }} />{" "}
        </Link> */}
      </header>
    </>
  );
};

export default Header;
