/* eslint-disable @next/next/no-img-element */
import React from "react";
import "./intro.css";
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';

const Intro = () => {
  return (
    <div>
      <div style={{ color: 'rgb(19, 61, 168)', marginLeft: '6%', fontSize: '50px' }}>
        <span style={{ textShadow: '4px 2px 0 rgb(148, 191, 246)' }}>Featured</span>
      </div>
      <div style={{ backgroundColor: 'linear-gradient', display: 'flex', paddingTop: '30px', marginLeft: '6%', marginRight: '6%' }}>
        <div style={{ flex: 1, width: '50%', paddingRight: '15%' }}>
          <div>
            <b>
              <span id="featuredTitle" style={{ textAlign: 'center', fontSize: '30px', color: 'rgb(19, 61, 168)' }}>
                Several Experiments with Descriptive Language
              </span>
            </b>
          </div>
          <hr />
          <div>
            <blockquote>
              <h2>
                <span style={{ fontFamily: 'quoteFont' }}>
                  "The silence, a weight most intangible but heavy, permeates the forest, its trees dead and barren and the ground thick with mud as incorporeal shadows sway and merge with the ghastly trees."
                </span>
              </h2>
              <h2 style={{ textAlign: 'left', fontFamily: 'quoteFont', textAlign: 'right' }}>
                --Timmy Zhang
              </h2>
            </blockquote>
          </div>
          <div style={{ paddingTop: '15px' }}>
            <a href="" role="button" className="button">
              <i className="bi bi-arrow-right-square-fill"></i>
              <span>View More</span>
            </a>
          </div>
        </div>
        <div style={{ flex: 2, width: '40%' }}>
          <img src="./featured.png" alt="Featured" style={{ alignItems: 'center', borderRadius: '100%', width: '90%', height: '75%' }} />
        </div>
      </div>
      <div style={{ top: '-200px', left: '1000px' }} className="bubble"></div>
      <div style={{ top: '400px', left: '-300px' }} className="bubble"></div>
    </div>
  );
};

export default Intro;
