import { Link } from 'react-router-dom';
import { FaFacebook, FaTwitter, FaInstagram, FaLinkedin, FaHome, FaPhone, FaEnvelope } from 'react-icons/fa';
import styles from './Footer.module.css';

const Footer = () => {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.grid}>
          <div className={styles.column}>
            <div className={styles.logo}>
              <FaHome className={styles.logoIcon} />
              <span>LuxeEstate</span>
            </div>
            <p className={styles.description}>
              Your trusted partner in finding the perfect home. We specialize in luxury properties and exceptional service.
            </p>
            <div className={styles.social}>
              <a href="#" className={styles.socialLink} aria-label="Facebook">
                <FaFacebook />
              </a>
              <a href="#" className={styles.socialLink} aria-label="Twitter">
                <FaTwitter />
              </a>
              <a href="#" className={styles.socialLink} aria-label="Instagram">
                <FaInstagram />
              </a>
              <a href="#" className={styles.socialLink} aria-label="LinkedIn">
                <FaLinkedin />
              </a>
            </div>
          </div>

          <div className={styles.column}>
            <h3 className={styles.columnTitle}>Quick Links</h3>
            <ul className={styles.links}>
              <li><Link to="/">Home</Link></li>
              <li><Link to="/properties">Properties</Link></li>
              <li><Link to="/about">About Us</Link></li>
              <li><Link to="/contact">Contact</Link></li>
            </ul>
          </div>

          <div className={styles.column}>
            <h3 className={styles.columnTitle}>Property Types</h3>
            <ul className={styles.links}>
              <li><Link to="/properties?type=house">Houses</Link></li>
              <li><Link to="/properties?type=apartment">Apartments</Link></li>
              <li><Link to="/properties?type=villa">Villas</Link></li>
              <li><Link to="/properties?type=condo">Condos</Link></li>
            </ul>
          </div>

          <div className={styles.column}>
            <h3 className={styles.columnTitle}>Contact Info</h3>
            <ul className={styles.contact}>
              <li>
                <FaPhone className={styles.icon} />
                <span>+1 (555) 123-4567</span>
              </li>
              <li>
                <FaEnvelope className={styles.icon} />
                <span>info@luxeestate.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className={styles.bottom}>
          <p>&copy; {new Date().getFullYear()} LuxeEstate. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
