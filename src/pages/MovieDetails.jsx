
import React from "react";
import { useParams, useNavigate } from "react-router-dom";

// Importing Navbar so that users can navigate through the website.
import Navbar from "../components/Navbar";

// Importing the movie list to find the details of the selected movie.
import movies from "../data/movies";

// MovieDetails component displays complete information about one movie.
function MovieDetails() {

  // useParams gets the movie ID from the URL.
  // For example, /movie/1 means the user selected movie with ID 1.
  const { id } = useParams();

  // useNavigate helps us move to the booking form page.
  const navigate = useNavigate();

  // Finding the selected movie from our movies array using its ID.
  const movie = movies.find((item) => item.id === Number(id));

  // If the movie ID does not exist, show a simple message.
  if (!movie) {
    return (
      <div className="not-found">
        <h2>Movie Not Found!</h2>
        <p>Sorry, we could not find the movie you selected.</p>

        {/* This button takes the user back to the home page */}
        <button onClick={() => navigate("/")}>
          Go Back Home
        </button>
      </div>
    );
  }

  return (
    <div className="details-page">

      {/* Navigation bar displayed at the top */}
      <Navbar />

      <div className="details-container">

        {/* Button to return to the movie collection */}
        <button
          className="back-btn"
          onClick={() => navigate("/")}
        >
          ← Back to Movies
        </button>

        {/* Main section containing poster and movie information */}
        <div className="details-content">

          {/* Selected movie poster */}
          <div className="details-poster">
            <img src={movie.image} alt={movie.title} />
          </div>

          {/* Movie information section */}
          <div className="details-info">

            <p className="details-label">NOW SHOWING ON CINEVIBE</p>

            {/* Displaying the selected movie title */}
            <h1>{movie.title}</h1>

            {/* Displaying the movie genre */}
            <p className="details-genre">{movie.genre}</p>

            {/* Showing rating and movie duration */}
            <div className="details-meta">
              <span>⭐ {movie.rating}/10</span>
              <span>⏱ {movie.duration}</span>
            </div>

            {/* Displaying the complete movie description */}
            <h3>About the Movie</h3>
            <p className="details-description">
              {movie.description}
            </p>

            {/* Displaying ticket price for the selected movie */}
            <div className="ticket-price">
              <span>Ticket Price</span>
              <h2>₹{movie.price}</h2>
            </div>

            {/* Clicking this button opens the booking form.
                The selected movie ID is passed through the URL. */}
            <button
              className="book-seat-btn"
              onClick={() => navigate(`/booking/${movie.id}`)}
            >
              Book Seat Now →
            </button>

          </div>
        </div>
      </div>

    </div>
  );
}

// Exporting this component so that it can be used in App.jsx.
export default MovieDetails;
