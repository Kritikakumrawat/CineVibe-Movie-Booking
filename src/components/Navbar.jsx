
import React from "react";
import { Link } from "react-router-dom";

// This component creates the navigation bar for our CineVibe website.
// It allows users to move between different sections of the website.

function Navbar() {
  return (
    <nav className="navbar">
      <div className="nav-container">

        {/* Website logo and name */}
        <Link to="/" className="logo">
          <span className="logo-icon">🎬</span>
          <span>CineVibe</span>
        </Link>

        {/* Navigation links */}
        <div className="nav-links">
          <Link to="/" className="nav-link">
            Home
          </Link>

          <a href="#movies" className="nav-link">
            Movies
          </a>

          <a href="#about" className="nav-link">
            About
          </a>
        </div>

        {/* Booking section button */}
        <Link to="/" className="nav-book-btn">
          Book Tickets
        </Link>

      </div>
    </nav>
  );
}

export default Navbar;
