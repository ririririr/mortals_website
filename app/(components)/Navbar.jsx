"use client";
import { useState } from "react";
import Image from "next/image";
import styles from "./Navbar.module.css"; // CSS Module for styling
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";
import Link from "next/link";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const toggleMenu = () => {
    setMenuOpen(!menuOpen);
  };

  const handleSearch = (e) => {
    e.preventDefault();
    const searchInput = e.target[0].value;
    window.location.href = `/search?pattern=${encodeURIComponent(searchInput)}`;
  };

  return (
    <header className={styles.header}>
      <Link href="/" className={`${styles.logo} no-underline`}>
        <Image src="/basislogo.png" alt="BG Logo" width={40} height={40} />
        <span>
          The
          <br />
          Mortals
        </span>
      </Link>
      <span className={styles.menuIcon} onClick={toggleMenu}>
        ☰
      </span>
      <nav id="nav" className={`${styles.nav} ${menuOpen ? styles.show : ""}`}>
        <ul>
          <li>
            <a href="/" id={styles.home}>
              Home
            </a>
          </li>
          <li>
            <a href="/aboutus">About Us</a>
          </li>
          <li>
            <a href="/humanities">Humanities</a>
          </li>
          <li>
            <a href="/socialScience">Social Science</a>
          </li>
          <li>
            <a href="/science">Science</a>
          </li>
          <li>
            <a href="/art">Art</a>
          </li>
          <div className={styles.separator}></div>
          <form className="d-flex" role="search" onSubmit={handleSearch}>
            <input
              className="form-control me-2"
              type="search"
              placeholder="Search"
              aria-label="Search"
            />
            <button type="submit" className="btn btn-primary">
              <i className="bi bi-search"></i>
            </button>
          </form>
        </ul>
      </nav>
    </header>
  );
};

export default Navbar;
