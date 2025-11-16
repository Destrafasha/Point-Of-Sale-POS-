import React from "react";
import ReactDOM from "react-dom/client";
import AppRouter from "./router/AppRouter";
import "./index.css";

// ✅ cek apakah .env kebaca
console.log("🌐 Backend API Base:", import.meta.env.VITE_API_BASE);

// Ambil tema tersimpan dari localStorage
const savedTheme = localStorage.getItem("theme") || "light";
document.documentElement.classList.remove("light", "dark");
document.documentElement.classList.add(savedTheme);
console.log("🌓 Tema aktif:", savedTheme);

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <AppRouter />
  </React.StrictMode>
);
