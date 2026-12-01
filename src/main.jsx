import React from "react";
import ReactDOM from "react-dom/client";

// Importing the main App component which contains all website pages.
import App from "./App";

// Importing global CSS styles for the complete website.
import "./index.css";

// Rendering our React application inside the root element of index.html.
ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);

