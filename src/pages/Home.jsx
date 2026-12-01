
import React from "react";
import { useNavigate } from "react-router-dom";

// Importing the Navbar component so that the same navigation bar
// appears at the top of our website.
import Navbar from "../components/Navbar";

// Importing the movie data from movies.js.
// This file contains the details of all 16 movies.
import movies from "../data/movies";

// Home component represents the main page of our CineVibe website.
function Home() {

  // useNavigate helps us move to another page when the user
  // clicks on the View Details button of any movie.
  const navigate = useNavigate();

  return (
    <div className="home-page">

      {/* Navigation bar displayed at the top of the website */}
      <Navbar />

      {/* Hero section introduces our movie booking website */}
      <section className="hero-section">
        <div className="hero-content">

          <p className="hero-tagline">YOUR CINEMA EXPERIENCE STARTS HERE</p>

          <h1>
            Book Your Favourite
            <br />
            <span>Movie Tickets</span>
          </h1>

          <p className="hero-description">
            Discover amazing movies, choose your favourite show
            and enjoy an unforgettable cinema experience with CineVibe.
          </p>

          {/* Clicking this button takes the user to the movie collection */}
          <a href="#movies" className="hero-btn">
            Explore Movies →
          </a>

        </div>

        {/* Decorative content on the right side of the hero section */}
        <div className="hero-visual">
          <div className="hero-emoji">🍿</div>
          <div className="hero-small-text">Lights. Camera. Action!</div>
        </div>
      </section>

      {/* Movie collection section containing all available movies */}
      <section className="movies-section" id="movies">

        <div className="section-heading">
          <div>
            <p className="section-subtitle">CHOOSE YOUR ENTERTAINMENT</p>
            <h2>Now Showing <span>🎬</span></h2>
          </div>

          {/* Shows the total number of movies available */}
          <p className="movie-count">{movies.length} Movies Available</p>
        </div>

        {/* Movie grid displays all movies in four columns */}
        <div className="movie-grid">

          {/* map() reads each movie from the array and creates a movie card */}
          {movies.map((movie) => (

            <div className="movie-card" key={movie.id}>

              {/* Movie poster image */}
              <div className="movie-poster">
                <img
                  src={movie.image}
                  alt={movie.title}
                />

                {/* Rating displayed on the movie poster */}
                <div className="movie-rating">
                  ⭐ {movie.rating}
                </div>
              </div>

              {/* Movie information displayed below the poster */}
              <div className="movie-info">

                <h3>{movie.title}</h3>

                <p className="movie-genre">{movie.genre}</p>

                <div className="movie-meta">
                  <span>⏱ {movie.duration}</span>
                  <span>₹{movie.price}</span>
                </div>

                {/* Clicking this button opens the selected movie's details page */}
                <button
                  className="details-btn"
                  onClick={() => navigate(`/movie/${movie.id}`)}
                >
                  View Details →
                </button>

              </div>
            </div>

          ))}

        </div>
      </section>

      {/* About section displayed at the bottom of the home page */}
      <section className="about-section" id="about">
        <h2>Why Choose CineVibe?</h2>
        <p>
          Enjoy a simple and convenient movie booking experience.
          Explore movies, check details and book your seats in just a few clicks.
        </p>
      </section>

      {/* Footer section containing website information */}
      <footer className="footer">
        <h3>🎬 CineVibe</h3>
        <p>Making every movie experience special.</p>
        <p>© 2026 CineVibe. All Rights Reserved.</p>
      </footer>

    </div>
  );
}

// Exporting Home so that it can be used inside App.jsx.
export default Home;
