// src/main.jsx
import { createRoot } from "react-dom/client";
import App from "./App.jsx";

// include for 
import "leaflet/dist/leaflet.css";

createRoot(document.getElementById("root")).render(<App />);
