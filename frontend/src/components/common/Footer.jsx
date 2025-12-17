import { Link } from "react-router-dom";
import {
  FaFacebook,
  FaTwitter,
  FaInstagram,
  FaEnvelope,
  FaPhone,
} from "react-icons/fa";
import styles from "./Footer.module.css";

const Footer = () => {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.grid}>
          <div className={styles.section}>
            <h3>About PharmaCare</h3>
            <p>
              Your trusted online pharmacy for quality medicines and healthcare
              products.
            </p>
          </div>

          <div className={styles.section}>
            <h3>Quick Links</h3>
            <Link to="/medicines">Medicines</Link>
            <Link to="/about">About Us</Link>
            <Link to="/contact">Contact</Link>
          </div>

          <div className={styles.section}>
            <h3>Contact Us</h3>
            <p>
              <FaEnvelope /> info@pharmacare.com
            </p>
            <p>
              <FaPhone /> +1 234 567 8900
            </p>
          </div>

          <div className={styles.section}>
            <h3>Follow Us</h3>
            <div className={styles.social}>
              <a href="#">
                <FaFacebook />
              </a>
              <a href="#">
                <FaTwitter />
              </a>
              <a href="#">
                <FaInstagram />
              </a>
            </div>
          </div>
        </div>

        <div className={styles.bottom}>
          <p>&copy; 2024 PharmaCare. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
