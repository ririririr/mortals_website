"use client";
import { useState } from "react";
import Image from "next/image";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";
import Link from "next/link";

const Footer = () => {
    return (
        <footer
            style={{
                backgroundColor: "rgb(79, 139, 250)",
                borderRadius: "15px 15px 0 0",
                padding: "20px",
                marginTop: "50px"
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
        </footer>
    );
};

export default Footer;
