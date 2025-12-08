import React from "react";
import "./Home.css";
import heroImage from "../user/services.webp";
import Service from "./Services";
import About from "./About";
import Contact from "./Contact";

export default function Home() {
  return (
    <>
      {/* Hero Section */}
      <div className="home-container">

        <div className="home-left">
          <h2>Welcome to <span className="highlight">LocalService</span></h2>

          <p>
            Your trusted platform to find skilled service providers near you.
            From home repairs 🛠️ to doorstep cleaning 🧹 and quick parcel delivery 🚚 — 
            everything is now one tap away!
          </p>

          <p>
            Choose your city, explore services, compare prices, check ratings ⭐ 
            and hire verified professionals instantly without any stress or delays.
          </p>

          <p>
            Whether it's <b>plumbing, electrical work, housekeeping, maintenance, painting, 
            or delivery needs</b> — we connect you to experts who ensure quality, safety
            and on-time service.
          </p>

          <button className="btn-explore">🚀 Explore Services</button>
        </div>

        <div className="home-right">
          <img src={heroImage} alt="Local services" />
        </div>

      </div>

      {/* Other Sections */}
      <Service />
      <About />
      <Contact />
    </>
  );
}
