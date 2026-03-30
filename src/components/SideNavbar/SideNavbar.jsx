import React from "react";
import "./SideNavbar.css";

export default function SideNavbar() {
  return (
    <div className="sidebar-container">
      <h2>Side Navbar</h2>
      <div className="sidebar">
        <a href="#">Home</a>
        <a href="#">About</a>
        <a href="#">Services</a>
        <a href="#">Contact</a>
      </div>
    </div>
  );
}