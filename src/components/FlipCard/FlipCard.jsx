import React from "react";
import "./FlipCard.css";

export default function FlipCard() {
  return (
    <div className="flip-wrapper">
      <div className="card">
        <div className="face front-face">
          <img src="ashal abbas img.png" alt="Poster" />
        </div>
        <div className="face back-face">
          <img className="avatar" src="ashal abbas img.png" alt="Profile" />
          <h3>Chisa Kuchiba (朽葉 千咲)</h3>
          <p>Silent Vanguard - Resonator <br /> Phantom Operative</p>
          <div className="socials">
            <a href="#" className="facebook"><i className="bx bxl-facebook"></i></a>
            <a href="#" className="twitter"><i className="bx bxl-twitter"></i></a>
            <a href="#" className="instagram"><i className="bx bxl-instagram"></i></a>
            <a href="#" className="youtube"><i className="bx bxl-youtube"></i></a>
          </div>
        </div>
      </div>
    </div>
  );
}