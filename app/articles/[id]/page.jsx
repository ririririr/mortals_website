"use client";
import axios from "axios";
import { useState, useEffect, useRef } from "react";
import { Document, Page as PDFPage, pdfjs } from "react-pdf";
import "react-pdf/dist/esm/Page/AnnotationLayer.css";
import "react-pdf/dist/Page/TextLayer.css";
import Navbar from "../../navbar/page";
import Footer from "../../footer/page";

// 设置 PDF.js 的 workerSrc
pdfjs.GlobalWorkerOptions.workerSrc = new URL(
  "pdfjs-dist/build/pdf.worker.min.mjs",
  import.meta.url,
).toString();

const Page = ({ params: { id } }) => {
  const [state, setState] = useState(false); // false = loading, true = loaded
  const [article, setArticle] = useState(null);
  const [error, setError] = useState(null);
  const [numPages, setNumPages] = useState(null);
  const [pageNumber, setPageNumber] = useState(1);
  const containerRef = useRef(null);

  useEffect(() => {
    const fetchArticle = async () => {
      try {
        const response = await axios.get(`/api/fetchArticle?id=${id}`);
        setArticle(response.data.article);
        setState(true);
      } catch (err) {
        console.log(err);
        setError("Failed to load article");
        setState(true);
      }
    };
    fetchArticle();
  }, [id]);

  const onDocumentLoadSuccess = ({ numPages }) => {
    setNumPages(numPages);
    setPageNumber(1);
  };

  const handleScroll = () => {
    if (containerRef.current) {
      const { scrollTop, scrollHeight, clientHeight } = containerRef.current;
      if (
        scrollTop + clientHeight >= scrollHeight - 10 &&
        pageNumber < numPages
      ) {
        setPageNumber((prevPageNumber) => prevPageNumber + 1);
      }
    }
  };

  return state ? (
    error ? (
      <div>{error}</div>
    ) : (
      <div>
        <Navbar />
        <h1>{article.title}</h1>
        <h2>{article.subTitle}</h2>
        <p>{article.summary}</p>
        <div
          ref={containerRef}
          onScroll={handleScroll}
          style={{ height: "80vh", overflowY: "auto" }}
        >
          <Document
            file={article.pdfPath}
            onLoadSuccess={onDocumentLoadSuccess}
            onLoadError={(error) => setError("Failed to load PDF file")}
          >
            {Array.from(new Array(pageNumber), (el, index) => (
              <PDFPage key={`page_${index + 1}`} pageNumber={index + 1} />
            ))}
          </Document>
        </div>
        <Footer />
      </div>
    )
  ) : (
    <div>Loading...</div>
  );
};

export default Page;
