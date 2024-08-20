/* eslint-disable @next/next/no-img-element */
"use client";
import React from "react";
import Navbar from "../navbar/page";
import styles from "./page.module.css";
import { useState, useEffect } from "react";
import axios from "axios";
import Footer from "../footer/page";
import Link from "next/link";

const SocialScience = () => {
  const [articles, setArticles] = useState([]);

  useEffect(() => {
    async function fetchArticles() {
      try {
        const response = await axios.get(
          "/api/fetchArticles?category=socialScience",
        );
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
        <h1 className={styles.category}>Social Science</h1>
        <div className={styles.separator}></div>
        {articles &&
          articles.map((article, index) => {
            if (index % 3 === 0) {
              return (
                <React.Fragment key={index}>
                  <div className={styles.grid}>
                    {articles.slice(index, index + 3).map((subArticle) => (
                      <Link
                        href={`/articles/${subArticle._id}`}
                        target="_blank"
                        key={subArticle._id}
                        className={`${styles.gridItem} no-underline`}
                      >
                        <img
                          src={subArticle.imgPath}
                          alt={subArticle.title}
                          className="w-full h-[14rem] object-cover"
                        />
                        <p className={styles.caption}>{subArticle.title}</p>
                        <p className={styles.title}>{subArticle.subTitle}</p>
                        <p className={styles.subtitle}>{subArticle.summary}</p>
                      </Link>
                    ))}
                  </div>
                  {index + 3 < articles.length && (
                    <div className={styles.separator}></div>
                  )}
                </React.Fragment>
              );
            }
            return null;
          })}
      </div>
      <Footer />
    </div>
  );
};

export default SocialScience;
