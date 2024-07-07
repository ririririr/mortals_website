import { useState } from "react";
import styles from "./Navbar.module.css";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const toggleMenu = () => {
    setMenuOpen(!menuOpen);
  };

  return (
    <header className={styles.header}>
      <div className={styles.logo}>
        <img src="/basislogo.png" alt="BG Logo" className={styles.logoImage} />
        <span className={styles.logoText}>
          Mortals
          <br /> Magazine
        </span>
      </div>
      <span className={styles.menuIcon} onClick={toggleMenu}>
        ☰
      </span>
      <nav className={`${styles.navbar} ${menuOpen ? styles.show : ""}`}>
        <ul>
          <li>
            <a href="#" id="home" className={styles.active}>
              Home
            </a>
          </li>
          <li>
            <a href="#">Featured</a>
          </li>
          <li>
            <a href="#">Humanities</a>
          </li>
          <li>
            <a href="#">Social Science</a>
          </li>
          <li>
            <a href="#">Science</a>
          </li>
          <li>
            <a href="#">Art</a>
          </li>
          <li>
            <a href="#">Past Physical Publications</a>
          </li>
          <li>
            <a href="#">About Us</a>
          </li>
        </ul>
      </nav>
    </header>
  );
};

export default Navbar;
