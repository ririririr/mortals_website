/* eslint-disable @next/next/no-img-element */
import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";
import "./intro.css";
import Navbar from "../navbar/page";

const Homepage = () => {
  return (
    <div
      style={{
        margin: 0,
        backgroundImage: "url(/bb2.jpg)",
        backgroundSize: "100% auto",
      }}
    >
      <img
        src="/bb2.jpg"
        style={{ width: "100%", height: "100%", position: "fixed", zIndex: -1 }}
        alt="Background"
      />
      <Navbar />
      <div id="intro">
        <div className="title">
          <span>The Mortals</span>
          <span className="slogan">
            <b>
              <i>
                Beyond objectification and beyond doubt, towards humility and
                humanity.
              </i>
            </b>
          </span>
        </div>
        <div
          id="carouselExampleAutoplaying"
          className="carousel slide"
          data-bs-ride="carousel"
          style={{ zIndex: 0 }}
        >
          <div className="carousel-inner">
            <div className="carousel-item active">
              <img src="/biph.png" className="d-block w-100" alt="..." />
            </div>
            <div className="carousel-item">
              <img src="/bisz.png" className="d-block w-100" alt="..." />
            </div>
            <div className="carousel-item">
              <img src="/bigz.png" className="d-block w-100" alt="..." />
            </div>
          </div>
          <button
            className="carousel-control-prev"
            type="button"
            data-bs-target="#carouselExampleAutoplaying"
            data-bs-slide="prev"
          >
            <span
              className="carousel-control-prev-icon"
              aria-hidden="true"
            ></span>
            <span className="visually-hidden">Previous</span>
          </button>
          <button
            className="carousel-control-next"
            type="button"
            data-bs-target="#carouselExampleAutoplaying"
            data-bs-slide="next"
          >
            <span
              className="carousel-control-next-icon"
              aria-hidden="true"
            ></span>
            <span className="visually-hidden">Next</span>
          </button>
        </div>
        <div
          style={{
            backgroundImage: "url('./bb5.jpeg')",
            backgroundSize: "100% auto",
            height: "670px",
            width: "100%",
            textAlign: "center",
            padding: "40px",
          }}
        >
          <div
            style={{
              backgroundColor: "rgba(255, 255, 255, 0.5)",
              padding: "20px 20px 40px 20px",
            }}
          >
            <span className="header" style={{ fontFamily: "titleFont" }}>
              Brief Introduction
            </span>
            <p
              style={{
                fontFamily: "'Times New Roman', Times, serif",
                fontSize: "35px",
              }}
            >
              Human life rarely lasts beyond a century – we appear and vanish
              like flickers of light, a mere blink in the vast expanse of the
              cosmos. As mortals, our flesh may not endure through time’s
              inevitability. Still, our arts, our cultures, and our thoughts may
              cross generations, as our magazine The Mortals seeks to broaden
              students&apos; perspectives, aiming to impart knowledge,
              creativity, and the essence of humanity beyond the years spent on
              campus, beyond the “shelf life” of our mortal souls, celebrating
              individuality with connections to societies. We welcome anyone and
              everyone, beyond objectification and beyond doubt, towards
              humility and humanity.
            </p>
          </div>
        </div>
      </div>
      <div id="featured" className="container" style={{ paddingTop: "20px" }}>
        <div
          className="row g-0 text-center"
          style={{ paddingLeft: "5%", paddingRight: "5%" }}
        >
          <div
            className="col-3"
            style={{ backgroundColor: "rgb(82, 147, 250)" }}
          >
            <h1
              className="text-white"
              style={{ marginTop: "77%", fontFamily: "featuredFont" }}
            >
              <b>Featured</b>
            </h1>
          </div>
          <div id="carouselExampleCaptions" className="carousel slide col-9">
            <div className="carousel-indicators">
              <button
                type="button"
                data-bs-target="#carouselExampleCaptions"
                data-bs-slide-to="0"
                className="active"
                aria-current="true"
                aria-label="Slide 1"
              ></button>
              <button
                type="button"
                data-bs-target="#carouselExampleCaptions"
                data-bs-slide-to="1"
                aria-label="Slide 2"
              ></button>
              <button
                type="button"
                data-bs-target="#carouselExampleCaptions"
                data-bs-slide-to="2"
                aria-label="Slide 3"
              ></button>
            </div>
            <div className="carousel-inner">
              <div className="carousel-item active">
                <div
                  className="d-block w-100"
                  style={{
                    backgroundImage: "url(/featured.png)",
                    backgroundSize: "100% auto",
                    height: "500px",
                  }}
                  alt="..."
                />
                <div
                  className="carousel-caption d-none d-md-block"
                  style={{
                    padding: "10px",
                    marginBottom: "80px",
                    backgroundColor: "rgba(0,0,0,0.3)",
                  }}
                >
                  <span className="articleTitle">
                    Several Experiments with Descriptive Language
                  </span>

                  <h4>
                    <span style={{ fontFamily: "quoteFont" }}>
                      "The silence, a weight most intangible but heavy,
                      permeates the forest, its trees dead and barren and the
                      ground thick with mud as incorporeal shadows sway and
                      merge with the ghastly trees."
                    </span>
                  </h4>
                  <h3 style={{ textAlign: "right", fontFamily: "quoteFont" }}>
                    --Timmy Zhang
                  </h3>

                  <button className="buttonRM">
                    <span>Read More</span>
                    <i
                      className="bi bi-arrow-right-circle-fill"
                      style={{ paddingLeft: "5px" }}
                    ></i>
                  </button>
                </div>
              </div>
              <div className="carousel-item">
                <div
                  className="d-block w-100"
                  style={{
                    backgroundImage: "url(/featured2.jpg)",
                    backgroundSize: "100% auto",
                    height: "500px",
                  }}
                  alt="..."
                />
                <div
                  className="carousel-caption d-none d-md-block"
                  style={{
                    padding: "10px",
                    marginBottom: "110px",
                    backgroundColor: "rgba(0,0,0,0.3)",
                  }}
                >
                  <span className="articleTitle">
                    The Paradox of Justified Injustice
                  </span>

                  <h4>
                    <span style={{ fontFamily: "quoteFont" }}>
                      "Bam - the sound of conviction, or freedom."
                    </span>
                  </h4>
                  <h3 style={{ textAlign: "right", fontFamily: "quoteFont" }}>
                    --Alex Huang
                  </h3>

                  <button className="buttonRM">
                    <span>Read More</span>
                    <i
                      className="bi bi-arrow-right-circle-fill"
                      style={{ paddingLeft: "5px" }}
                    ></i>
                  </button>
                </div>
              </div>
              <div className="carousel-item">
                <div
                  className="d-block w-100"
                  style={{
                    backgroundImage: "url(/featured3.webp)",
                    backgroundSize: "100% auto",
                    height: "500px",
                  }}
                  alt="..."
                />
                <div
                  className="carousel-caption d-none d-md-block"
                  style={{
                    padding: "10px",
                    marginBottom: "90px",
                    backgroundColor: "rgba(0,0,0,0.3)",
                  }}
                >
                  <span className="articleTitle">
                    Nations and Nationalistic Symbols
                  </span>

                  <h4>
                    <span style={{ fontFamily: "quoteFont" }}>
                      "Tourists simplify nations to iconic symbols due to modern
                      constraints."{" "}
                    </span>
                  </h4>
                  <h3 style={{ textAlign: "right", fontFamily: "quoteFont" }}>
                    --James Hong
                  </h3>
                  <h4>
                    <span
                      style={{
                        fontFamily: "'Times New Roman', Times, serif",
                        textAlign: "center",
                      }}
                    >
                      Discover how limited holidays, social media, and low-cost
                      carriers shape our travel perceptions.
                    </span>
                  </h4>

                  <button className="buttonRM">
                    <span>Read More</span>
                    <i
                      className="bi bi-arrow-right-circle-fill"
                      style={{ paddingLeft: "5px" }}
                    ></i>
                  </button>
                </div>
              </div>
            </div>
            <button
              className="carousel-control-prev"
              type="button"
              data-bs-target="#carouselExampleCaptions"
              data-bs-slide="prev"
            >
              <span
                className="carousel-control-prev-icon"
                aria-hidden="true"
              ></span>
              <span className="visually-hidden">Previous</span>
            </button>
            <button
              className="carousel-control-next"
              type="button"
              data-bs-target="#carouselExampleCaptions"
              data-bs-slide="next"
            >
              <span
                className="carousel-control-next-icon"
                aria-hidden="true"
              ></span>
              <span className="visually-hidden">Next</span>
            </button>
          </div>
        </div>
      </div>
      <footer style={{ marginTop: "50px" }}>
        <div
          style={{
            backgroundColor: "rgb(79, 139, 250)",
            borderRadius: "15px 15px 0 0",
            padding: "20px",
          }}
        >
          <div style={{ display: "flex", color: "white" }}>
            <div
              id="submission"
              style={{ flex: 4, width: "50%", paddingLeft: "2%" }}
            >
              <h3>Submission</h3>
              <h6>Your work will be revised before submission.</h6>
              <h6>Notifications will be sent via email</h6>
              <button
                type="button"
                className="btn btn-primary"
                style={{ marginTop: "20px" }}
              >
                Submit your article here!
              </button>
            </div>
            <div style={{ flex: 2, width: "30%", paddingRight: "5%" }}>
              <h3>Contact Us</h3>
              <h5>Email: themortals@basischina.com</h5>
              <h5>WeChat:</h5>
              <h5>Teams:</h5>
              <h5>Phone Number</h5>
            </div>
            <div id="documentations" style={{ flex: 3, width: "30%" }}>
              <h3>Documentations</h3>
              <a href="#">
                <h5>Terms of Use</h5>
              </a>
              <a href="#">
                <h5>Privacy</h5>
              </a>
              <a href="#">
                <h5>Copyrights</h5>
              </a>
            </div>
            <div
              style={{
                flex: 2,
                width: "10%",
                paddingTop: "150px",
                paddingLeft: "50px",
              }}
            >
              <button type="button" className="btn btn-light">
                Editors Login
              </button>
            </div>
          </div>
          <hr />
          <div style={{ paddingBottom: "20px", color: "white" }}>
            <h6 style={{ float: "left" }}>@The Mortals 2024</h6>
            <h6 style={{ float: "right" }}>All rights reserved</h6>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Homepage;
