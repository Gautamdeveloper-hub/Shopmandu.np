import styles from "./login.module.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faFacebook,
  faGithub,
  faGooglePlusG,
} from "@fortawesome/free-brands-svg-icons";

const Login = () => {
  return (
    <div className={styles.container}>
      <div className={styles.login}>
        <form action="">
          <h1 className="text-2xl text-center">Sign up</h1>
          <div className={styles.icon}>
            <a href="">
              <FontAwesomeIcon
                icon={faGooglePlusG}
                style={{ fontSize: "20px" }}
              />
            </a>

            <a href="" className="">
              <FontAwesomeIcon
                icon={faFacebook}
                style={{ fontSize: "20px", marginTop: "10px" }}
              />
            </a>

            <a href="">
              <FontAwesomeIcon icon={faGithub} style={{ fontSize: "20px" }} />
            </a>
          </div>
          <input type="email" placeholder="Email" />
          <input type="password" placeholder="Password" />
          <button className={styles.btn}>Sign up</button>
        </form>
      </div>
      <div className={styles.toggle}>
        <h2 className="text-amber-50 text-center ">Hello, Friend!</h2>
        <p className="text-amber-50 text-center">
          Register with your personal detalis to use all for site
        </p>
        <button className={styles.btn1}>Sign up</button>
      </div>
    </div>
  );
};

export default Login;
