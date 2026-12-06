import React from "react";
import { createRoot } from "react-dom/client";

import App from "./App.jsx";
import appConfig from "./config/appConfig.js";

import "./styles.css";

// Update browser tab title from central configuration
document.title = appConfig.name;

createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);