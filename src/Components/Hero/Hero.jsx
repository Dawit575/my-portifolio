import React from "react";
import "./Hero.css";
import hero from '../../assets/Hero.png'
import { Link } from "react-router-dom";
function Hero() {
  return (
    <div className="hero"
      style={{ backgroundImage: `url(${hero})` }}>
      <div className="hero-overlay">
        <div className="hero-content">
          <h1>Hi, I am Dawit Tadesse</h1>
          <h2>Software Engineer</h2>
          <p>Web & Software Development</p>
         <div className="hero-btn">
  <a href="#portfolio" className="hero-button">
    View My Work
  </a>

  <a href="#contact" className="hero-button resume-btn">
    Hire Me
  </a>
</div>
        </div>
      </div>
      
    </div>
  );
}

export default Hero;