import React from "react";
import { useLocation, useNavigate } from "react-router-dom";

// Importing Navbar to maintain the same website design.
import Navbar from "../components/Navbar";

function Confirmation() {

  // useLocation receives the booking information passed from BookingForm.
  const location = useLocation();

  // navigate helps the user return to the home page.
  const navigate = useNavigate();

  // Getting the saved booking information from navigation state.
  const booking = location.state;

  // If someone opens this page without completing a booking,
  // we show a message instead of displaying empty information.
  if (!booking) {
    return (
      <div className="confirmation-page">
        <Navbar />

        <div className="confirmation-card">
          <h2>No Booking Found!</h2>
          <p>Please select a movie and complete your booking first.</p>

          <button onClick={() => navigate("/")}>
            Go to Home
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="confirmation-page">

      {/* Website navigation bar */}
      <Navbar />

      <div className="confirmation-container">

        <div className="confirmation-card">

          {/* Success icon tells the user that booking is complete */}
          <div className="success-icon">✓</div>

          <p className="success-label">BOOKING SUCCESSFUL</p>

          <h1>Congratulations!</h1>

          <p className="success-message">
            Your movie ticket has been booked successfully.
            Get ready for an amazing cinema experience!
          </p>

          {/* Unique booking ID generated during form submission */}
          <div className="booking-id-box">
            <span>Your Booking ID</span>
            <h2>{booking.bookingId}</h2>
          </div>

          {/* Displaying all details entered by the user */}
          <div className="booking-summary">

            <h3>Booking Details</h3>

            <div className="summary-row">
              <span>Name</span>
              <strong>{booking.name}</strong>
            </div>

            <div className="summary-row">
              <span>Email</span>
              <strong>{booking.email}</strong>
            </div>

            <div className="summary-row">
              <span>Mobile Number</span>
              <strong>{booking.mobile}</strong>
            </div>

            <div className="summary-row">
              <span>Movie</span>
              <strong>{booking.movieTitle}</strong>
            </div>

            <div className="summary-row">
              <span>Ticket Price</span>
              <strong>₹{booking.moviePrice}</strong>
            </div>

          </div>

          {/* This button takes the user back to the movie collection */}
          <button
            className="home-btn"
            onClick={() => navigate("/")}
          >
            Back to Home →
          </button>

        </div>
      </div>
    </div>
  );
}

export default Confirmation;
