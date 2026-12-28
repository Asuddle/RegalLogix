import { StrictMode } from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import "./index.css";
import App from "./App.tsx";

const root = document.getElementById("root")!;
const app = (
  <StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </StrictMode>
);

// The home page is pre-rendered at build time, in the default dark theme (scripts/prerender.mjs).
const prerendered =
  root.hasChildNodes() &&
  window.location.pathname === "/" &&
  document.documentElement.classList.contains("dark");

if (prerendered) hydrateRoot(root, app);
else createRoot(root).render(app);
