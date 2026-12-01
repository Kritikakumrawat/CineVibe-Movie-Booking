import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

// Importing all four pages of our movie booking application.
import Home from "./pages/Home";
import MovieDetails from "./pages/MovieDetails";
import BookingForm from "./pages/BookingForm";
import Confirmation from "./pages/Confirmation";

// Importing the CSS file for the complete website design.
import "./App.css";

function App() {
  return (

    // BrowserRouter enables navigation without refreshing the website.
    <BrowserRouter>

      {/* Routes define which component should open for each URL. */}
      <Routes>

        {/* Page 1: Displays all available movies. */}
        <Route path="/" element={<Home />} />

        {/* Page 2: Displays details of the selected movie. */}
        <Route path="/movie/:id" element={<MovieDetails />} />

        {/* Page 3: Collects the user's booking information. */}
        <Route path="/booking/:id" element={<BookingForm />} />

        {/* Page 4: Displays the successful booking confirmation. */}
        <Route path="/confirmation" element={<Confirmation />} />

      </Routes>
    </BrowserRouter>
  );
}

export default App;
