/* eslint-disable @next/next/no-img-element */
"use client";
import React from "react";
import Navbar from "../navbar/page";
import styles from "./page.module.css";
import { useEffect, useState } from "react";
import axios from "axios";
import Footer from "../footer/page";

const Science = () => {
  const [articles, setArticles] = useState([]);

  useEffect(() => {
    async function fetchArticles() {
      try {
        const response = await axios.get("/api/fetchArticles?category=science");
        setArticles(response.data.articles);
      } catch (error) {
        if (error.response && error.response.status === 404) {
          console.log("No articles found", error);
        } else {
          console.error("Error fetching articles", error);
        }
      }
    }
    fetchArticles();
  }, []);
  return (
    <div className={styles.page}>
      <Navbar />
      <div className={styles.container}>
        <h1 className={styles.category}>Science</h1>
        <div className={styles.separator}></div>
        <div className={styles.grid}>
          <a
            className={styles.gridItem}
            href={"../articles/66b4eabf16a673dc32e930c9"}
            style={{ display: "block", textDecoration: "none" }}
          >
            <img
              src="/mmexport1722249005821.jpg"
              alt="Russia’s bloody summer offensive is hurting Ukraine"
            />
            <p className={styles.caption}>Pushing hard</p>
            <p className={styles.title}>
              Russia's bloody summer offensive is hurting Ukraine
            </p>
            <p className={styles.subtitle}>
              Kremlin troops are making gains in the Donbas region
            </p>
          </a>
          <div className={styles.gridItem}>
            <img
              src="/mmexport1722249005821.jpg"
              alt="How much of a difference will Ukraine’s new F-16s make?"
            />
            <p className={styles.caption}>Late arrival</p>
            <p className={styles.title}>
              How much of a difference will Ukraine’s new F-16s make?
            </p>
            <p className={styles.subtitle}>
              Too few to beat Russia’s air force, but a strong symbolic start
            </p>
          </div>
          <div className={styles.gridItem}>
            <img
              src="/mmexport1722249005821.jpg"
              alt="Some Germans think the hostage exchange with Russia was a dirty deal"
            />
            <p className={styles.caption}>The grubby price of freedom</p>
            <p className={styles.title}>
              Some Germans think the hostage exchange with Russia was a dirty
              deal
            </p>
            <p className={styles.subtitle}>
              But preserving good relations with America was more important
            </p>
          </div>
        </div>
        <div className={styles.rowSeparator}></div>
        <div className={styles.grid}>
          <div className={styles.gridItem}>
            <img
              src="/mmexport1722249005821.jpg"
              alt="New sanctions impact on European economy"
            />
            <p className={styles.caption}>Economic impact</p>
            <p className={styles.title}>
              New sanctions impact on European economy
            </p>
            <p className={styles.subtitle}>
              How the latest sanctions are affecting businesses in Europe
            </p>
          </div>
          <div className={styles.gridItem}>
            <img
              src="/mmexport1722249005821.jpg"
              alt="Climate change and its effects in Europe"
            />
            <p className={styles.caption}>Climate crisis</p>
            <p className={styles.title}>
              Climate change and its effects in Europe
            </p>
            <p className={styles.subtitle}>
              The ongoing challenges and solutions being proposed
            </p>
          </div>
          <div className={styles.gridItem}>
            <img
              src="/mmexport1722249005821.jpg"
              alt="Tech innovations in European startups"
            />
            <p className={styles.caption}>Innovation</p>
            <p className={styles.title}>
              Tech innovations in European startups
            </p>
            <p className={styles.subtitle}>
              The latest trends and breakthroughs in the tech scene
            </p>
          </div>
        </div>
        <div className={styles.rowSeparator}></div>
        <div className={styles.grid}>
          <div className={styles.gridItem}>
            <img
              src="/mmexport1722249005821.jpg"
              alt="European sports highlights of the week"
            />
            <p className={styles.caption}>Sports</p>
            <p className={styles.title}>
              European sports highlights of the week
            </p>
            <p className={styles.subtitle}>
              A roundup of the most exciting sports events
            </p>
          </div>
          <div className={styles.gridItem}>
            <img
              src="/mmexport1722249005821.jpg"
              alt="Cultural festivals happening in Europe"
            />
            <p className={styles.caption}>Culture</p>
            <p className={styles.title}>
              Cultural festivals happening in Europe
            </p>
            <p className={styles.subtitle}>
              Explore the vibrant cultural events across the continent
            </p>
          </div>
          <div className={styles.gridItem}>
            <img
              src="/mmexport1722249005821.jpg"
              alt="Political developments in the EU"
            />
            <p className={styles.caption}>Politics</p>
            <p className={styles.title}>Political developments in the EU</p>
            <p className={styles.subtitle}>
              Recent changes and their implications for the future
            </p>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default Science;
