import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import SnowBackground from "./components/snow/Snow.jsx";
import HeartEffect from "./components/touch/Touch.jsx";

createRoot(document.getElementById("root")).render(
  <>
    <SnowBackground />
    <HeartEffect />
    <App />
  </>
);
