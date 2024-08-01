// components/Navbar.js

import { useState } from "react";
import Image from "next/image";
import styles from "./Navbar.module.css"; // CSS Module for styling

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const toggleMenu = () => {
    setMenuOpen(!menuOpen);
  };

  return (
    <header className={styles.header}>
      <div className={styles.logo}>
        <Image src="/basislogo.png" alt="BG Logo" width={40} height={40} />
        <span>
          The
          <br />
          Mortals
        </span>
      </div>
      <span className={styles.menuIcon} onClick={toggleMenu}>
        ☰
      </span>
      <nav className={`${styles.nav} ${menuOpen ? styles.show : ""}`}>
        <ul>
          <li>
            <a href="#" id={styles.home}>
              Home
            </a>
          </li>
          <li>
            <a href="#">About Us</a>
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
          <div className={styles.separator}></div>
          <button className={styles.searchButton}>
            Search contents
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
              <path d="M10 17l5-5-5-5v10z" />
            </svg>
          </button>
        </ul>
      </nav>
    </header>
  );
};

export default Navbar;
