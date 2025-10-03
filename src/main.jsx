// src/main.jsx
import React from "react";
import { createRoot } from "react-dom/client";

// Tailwind v4 entry (must exist and contain:  @import "tailwindcss"; )
import "./index.css";

import App from "./App.jsx";

createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
