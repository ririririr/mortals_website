"use client";
import axios from "axios";
import { useState, useEffect } from "react";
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

  const goToPrevPage = () =>
    setPageNumber((prevPageNumber) => Math.max(prevPageNumber - 1, 1));
  const goToNextPage = () =>
    setPageNumber((prevPageNumber) => Math.min(prevPageNumber + 1, numPages));

  return state ? (
    error ? (
      <div>{error}</div>
    ) : (
      <div>
        <Navbar />
        <h1>{article.title}</h1>
        <h2>{article.subTitle}</h2>
        <p>{article.summary}</p>
        <div>
          <Document
            file={article.pdfPath}
            onLoadSuccess={onDocumentLoadSuccess}
            onLoadError={(error) => setError("Failed to load PDF file")}
          >
            <PDFPage pageNumber={pageNumber} />
          </Document>
          <div>
            <button onClick={goToPrevPage} disabled={pageNumber <= 1}>
              Previous
            </button>
            <button onClick={goToNextPage} disabled={pageNumber >= numPages}>
              Next
            </button>
          </div>
          <p>
            Page {pageNumber} of {numPages}
          </p>
        </div>
        <Footer />
      </div>
    )
  ) : (
    <div>Loading...</div>
  );
};

export default Page;
