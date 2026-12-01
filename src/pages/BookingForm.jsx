
import React, { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";

// Importing Navbar and movie data for the booking page.
import Navbar from "../components/Navbar";
import movies from "../data/movies";

function BookingForm() {

  // Getting the selected movie ID from the URL.
  const { id } = useParams();

  // Using navigate to open the confirmation page after booking.
  const navigate = useNavigate();

  // Finding which movie the user wants to book.
  const movie = movies.find((item) => item.id === Number(id));

  // State variables store the details entered by the user.
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [mobile, setMobile] = useState("");

  // This function runs when the user submits the booking form.
  const handleSubmit = (event) => {

    // Preventing the browser from refreshing the page.
    event.preventDefault();

    // Checking whether the name contains only valid characters.
    if (!/^[a-zA-Z\s]{2,}$/.test(name.trim())) {
      alert("Please enter a valid name.");
      return;
    }

    // Checking whether the entered email has a valid format.
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      alert("Please enter a valid email address.");
      return;
    }

    // Checking whether the mobile number contains exactly 10 digits.
    if (!/^[6-9]\d{9}$/.test(mobile)) {
      alert("Please enter a valid 10-digit mobile number.");
      return;
    }

    // Creating an object containing the booking details.
    const bookingDetails = {
      bookingId: "CV" + Math.floor(100000 + Math.random() * 900000),
      name: name.trim(),
      email: email,
      mobile: mobile,
      movieTitle: movie.title,
      moviePrice: movie.price
    };

    // Saving the booking information so that it can be displayed
    // on the confirmation page.
    navigate("/confirmation", {
      state: bookingDetails
    });
  };

  // If the selected movie does not exist, show an error message.
  if (!movie) {
    return <h2>Movie not found!</h2>;
  }

  return (
    <div className="booking-page">

      {/* Displaying the common navigation bar */}
      <Navbar />

      <div className="booking-container">

        {/* Heading and selected movie information */}
        <div className="booking-heading">
          <p className="section-subtitle">ALMOST THERE!</p>
          <h1>Complete Your Booking 🎟️</h1>
          <p>Enter your details to confirm your movie ticket.</p>
        </div>

        <div className="booking-card">

          {/* Showing which movie the user has selected */}
          <div className="selected-movie">
            <img src={movie.image} alt={movie.title} />

            <div>
              <h3>{movie.title}</h3>
              <p>{movie.genre}</p>
              <h3>₹{movie.price}</h3>
            </div>
          </div>

          {/* Booking form collects the user's personal details */}
          <form onSubmit={handleSubmit} className="booking-form">

            <div className="form-group">
              <label htmlFor="name">Full Name</label>

              <input
                type="text"
                id="name"
                placeholder="Enter your full name"
                value={name}
                onChange={(event) => setName(event.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="email">Email Address</label>

              <input
                type="email"
                id="email"
                placeholder="Enter your email address"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="mobile">Mobile Number</label>

              <input
                type="tel"
                id="mobile"
                placeholder="Enter your 10-digit mobile number"
                value={mobile}
                onChange={(event) => setMobile(event.target.value)}
                maxLength="10"
                required
              />
            </div>

            {/* Displaying the total ticket amount */}
            <div className="total-price">
              <span>Total Amount</span>
              <strong>₹{movie.price}</strong>
            </div>

            {/* Submitting the form creates a booking confirmation */}
            <button type="submit" className="confirm-booking-btn">
              Confirm Booking →
            </button>

          </form>
        </div>
      </div>
    </div>
  );
}

export default BookingForm;
