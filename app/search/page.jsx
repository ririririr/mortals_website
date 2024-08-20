/* eslint-disable @next/next/no-img-element */
// app/search/page.js
"use client";
import React from "react";
import Navbar from "../navbar/page";
import styles from "./page.module.css";
import { useState, useEffect } from "react";
import axios from "axios";
import { useSearchParams } from "next/navigation";
import { useRef } from "react";
import search from "@/functions/search";
import Footer from "../footer/page";

const SearchPage = () => {
  const [articles, setArticles] = useState([]);
  const [searchResults, setSearchResults] = useState([]);
  const [searchInput, setSearchInput] = useState("");
  const [isFetchComplete, setIsFetchComplete] = useState(false);
  const formRef = useRef();
  const searchParams = useSearchParams();
  const pattern = searchParams.get("pattern");

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.get("/api/fetchdata?reqstats=all");
        if (!response.data.results || response.data.results.length === 0) {
          console.log("No articles found");
          setArticles([]);
        } else {
          setArticles(response.data.results);
        }
      } catch (error) {
        if (error.response && error.response.status === 404) {
          console.log("No articles found", error);
        } else {
          console.error("Error fetching data", error);
        }
        setArticles([]);
      } finally {
        setIsFetchComplete(true);
      }
    };

    fetchData();
  }, []);

  const handleSearch = () => {
    searchAction(searchInput);
  };

  useEffect(() => {
    if (isFetchComplete && pattern) {
      setSearchInput(pattern);
      if (searchInput === pattern) {
        console.log(searchInput);
        formRef.current.dispatchEvent(
          new Event("submit", { cancelable: true, bubbles: true }),
        );
      }
    }
  }, [isFetchComplete, pattern, searchInput]);

  const searchAction = (pattern) => {
    const results = search(articles, pattern);
    setSearchResults(results);
    console.log(results);
  };

  return (
    <div className={styles.page}>
      <Navbar /> {/* Navbar Component */}
      <form
        ref={formRef}
        className={styles.searchBar}
        onSubmit={(e) => {
          e.preventDefault();
          handleSearch(searchInput);
        }}
      >
        <input
          type="text"
          placeholder="Search..."
          value={searchInput}
          onChange={(e) => setSearchInput(e.target.value)}
          className={styles.searchInput}
        />
        <button className={styles.searchButton} type="submit">
          🔍
        </button>
      </form>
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
            <h3>Three things we learned from Arsenal&apos;s America tour</h3>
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
      <Footer />
    </div>
  );
};

export default SearchPage;
