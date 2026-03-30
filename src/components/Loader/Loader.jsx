import React from "react";
import "./Loader.css";

export default function Loader() {
  return (
    <div className="loader-container">
      <h2>Animated Loader</h2>
      <div className="loader">
        <span></span><span></span><span></span><span></span>
      </div>
    </div>
  );
}