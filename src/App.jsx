import React from "react";
import "./App.css";
import ContactForm from "./components/ContactForm/ContactForm";
import FlipCard from "./components/FlipCard/FlipCard";
import GradientText from "./components/GradientText/GradientText";
import Loader from "./components/Loader/Loader";
import LoginForm from "./components/LoginForm/LoginForm";
import SearchBox from "./components/SearchBox/SearchBox";
import SideNavbar from "./components/SideNavbar/SideNavbar";

function App() {
  return (
    <div className="App">
      <h1>All Projects</h1>
      <section><h2>Contact Form Project</h2><ContactForm /></section>
      <section><h2>Flip Card Project</h2><FlipCard /></section>
      <section><h2>Gradient Text Project</h2><GradientText /></section>
      <section><h2>Loader Animation Project</h2><Loader /></section>
      <section><h2>Login Form Project</h2><LoginForm /></section>
      <section><h2>Search Box Project</h2><SearchBox /></section>
      <section><h2>Side Navbar Project</h2><SideNavbar /></section>
    </div>
  );
}

export default App;