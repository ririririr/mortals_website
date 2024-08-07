// app/search/page.js
import React from "react";
import Navbar from "./Navbar";
import styles from "./page.module.css";

const SearchPage = () => {
  return (
    <div className={styles.page}>
      <Navbar /> {/* Navbar Component */}
      <div className={styles.searchBar}>
        <input
          type="text"
          placeholder="Search..."
          className={styles.searchInput}
        />
        <button className={styles.searchButton}>🔍</button>
      </div>
      <div className={styles.results}>
        <div className={styles.result}>
          <img src="/basislogo.png" alt="News" className={styles.resultImage} />
          <div className={styles.resultContent}>
            <p className={styles.date}>26 Jul 2024</p>
            <h3>Venezuela election: Five things you need to know</h3>
            <p>
              Venezuelans vote in a presidential election which could see the
              country change course after 25 years.
            </p>
            <p className={styles.category}>Latin America</p>
          </div>
        </div>
        <div className={styles.result}>
          <img
            src="/basislogo.png"
            alt="Sports"
            className={styles.resultImage}
          />
          <div className={styles.resultContent}>
            <p className={styles.date}>4 days ago</p>
            <h3>Three things we learned from Arsenal's America tour</h3>
            <p>
              Arsenal have Manchester City in their sights in the new Premier
              League season, says chief football news reporter Simon Stone.
            </p>
            <p className={styles.category}>Arsenal</p>
          </div>
        </div>
        <div className={styles.result}>
          <img
            src="/basislogo.png"
            alt="Travel"
            className={styles.resultImage}
          />
          <div className={styles.resultContent}>
            <p className={styles.date}>4 hrs ago</p>
            <h3>Free things you can do in Wiltshire this summer</h3>
            <p>
              Six weeks is a long time to keep the family entertained, so here
              is a list of some free activities.
            </p>
            <p className={styles.category}>Travel</p>
          </div>
        </div>
        {/* Additional results can be added here */}
      </div>
    </div>
  );
};

export default SearchPage;
