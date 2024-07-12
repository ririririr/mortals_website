/* eslint-disable @next/next/no-img-element */
"use client";
import React from "react";
import "./intro.css";
import { useEffect } from "react";
import "bootstrap/dist/css/bootstrap.min.css";

const Intro = () => {
  useEffect(() => {
    require("bootstrap/dist/js/bootstrap");
  }, []);

  return (
    <div style={{ margin: 0, backgroundImage: "url(./background.jpg)" }}>
      <img
        src="./bb2.jpg"
        width="100%"
        height="100%"
        style={{ position: "fixed", zIndex: -1 }}
        alt="Background"
      />
      <nav
        id="navbar"
        className="navbar navbar-expand-lg bg-body-tertiary"
        style={{
          backgroundImage: "url('./bb2.jpg')",
          backgroundSize: "100% auto",
          position: "fixed",
          width: "100%",
          height: "100px",
          zIndex: 999,
        }}
      >
        <div className="container-fluid">
          <img id="logo" src="./logo.png" alt="Logo" />
          <a className="navbar-brand" style={{ fontSize: "30px" }} href="#">
            The Mortals
          </a>
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarSupportedContent"
            aria-controls="navbarSupportedContent"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className="collapse navbar-collapse" id="navbarSupportedContent">
            <ul className="navbar-nav me-auto mb-2 mb-lg-0">
              <li className="nav-item">
                <a className="nav-link active" aria-current="page" href="#">
                  Home
                </a>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="#">
                  About Us
                </a>
              </li>
              <li className="nav-item dropdown">
                <a
                  className="nav-link dropdown-toggle"
                  href="#"
                  role="button"
                  data-bs-toggle="dropdown"
                  aria-expanded="false"
                >
                  Literature
                </a>
                <ul className="dropdown-menu">
                  <li>
                    <a className="dropdown-item" href="#">
                      Poetry
                    </a>
                  </li>
                  <li>
                    <a className="dropdown-item" href="#">
                      Literary reviews
                    </a>
                  </li>
                  <li>
                    <hr className="dropdown-divider" />
                  </li>
                  <li>
                    <a className="dropdown-item" href="#">
                      View All
                    </a>
                  </li>
                </ul>
              </li>
              <li className="nav-item dropdown">
                <a
                  className="nav-link dropdown-toggle"
                  href="#"
                  role="button"
                  data-bs-toggle="dropdown"
                  aria-expanded="false"
                >
                  Science
                </a>
                <ul className="dropdown-menu">
                  <li>
                    <a className="dropdown-item" href="#">
                      Life Science
                    </a>
                  </li>
                  <li>
                    <a className="dropdown-item" href="#">
                      Mechanics
                    </a>
                  </li>
                  <li>
                    <hr className="dropdown-divider" />
                  </li>
                  <li>
                    <a className="dropdown-item" href="#">
                      View All
                    </a>
                  </li>
                </ul>
              </li>
              <li className="nav-item dropdown">
                <a
                  className="nav-link dropdown-toggle"
                  href="#"
                  role="button"
                  data-bs-toggle="dropdown"
                  aria-expanded="false"
                >
                  Social Studies
                </a>
                <ul className="dropdown-menu">
                  <li>
                    <a className="dropdown-item" href="#">
                      Behavioral Science
                    </a>
                  </li>
                  <li>
                    <a className="dropdown-item" href="#">
                      Economics
                    </a>
                  </li>
                  <li>
                    <hr className="dropdown-divider" />
                  </li>
                  <li>
                    <a className="dropdown-item" href="#">
                      View All
                    </a>
                  </li>
                </ul>
              </li>
            </ul>
            <form className="d-flex" role="search">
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
          </div>
        </div>
      </nav>
      <div style={{ height: "120px" }}></div>
      <div id="intro"></div>
      <div id="featured" className="container">
        <div
          className="row g-0 text-center"
          style={{ paddingLeft: "5%", paddingRight: "5%" }}
        >
          <div
            className="col-3"
            style={{ backgroundImage: "url('./fb5.jpeg')" }}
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
                    backgroundColor: "rgb(48, 23, 135)",
                    height: "500px",
                  }}
                ></div>
                <div className="carousel-caption d-none d-md-block">
                  <h5>First slide label</h5>
                  <p>
                    Some representative placeholder content for the first slide.
                  </p>
                </div>
              </div>
              <div className="carousel-item">
                <div
                  className="d-block w-100"
                  style={{ backgroundColor: "aqua", height: "500px" }}
                ></div>
                <div className="carousel-caption d-none d-md-block">
                  <h5>Second slide label</h5>
                  <p>
                    Some representative placeholder content for the second
                    slide.
                  </p>
                </div>
              </div>
              <div className="carousel-item">
                <div
                  className="d-block w-100"
                  style={{
                    backgroundColor: "rgb(149, 223, 46)",
                    height: "500px",
                  }}
                ></div>
                <div className="carousel-caption d-none d-md-block">
                  <h5>Third slide label</h5>
                  <p>
                    Some representative placeholder content for the third slide.
                  </p>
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
            backgroundColor: "rgb(66, 131, 252)",
            borderRadius: "15px 15px 0px 0px",
            display: "flex",
          }}
        >
          <div
            id="submission"
            style={{
              flex: "1 col",
              width: "40%",
              paddingLeft: "2%",
              color: "white",
            }}
          >
            <h3>Submission</h3>
            <h6>Your work will be revised before submission.</h6>
            <h6>Notifications will be sent via email</h6>
            <button type="button" className="btn btn-primary">
              Submit your article here!
            </button>
          </div>
          <div id="submission" style={{ flex: "2 col" }}>
            <h3>Submission</h3>
            <h5>Your work will be revised before submission.</h5>
            <h5>Notifications will be sent via email</h5>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Intro;
