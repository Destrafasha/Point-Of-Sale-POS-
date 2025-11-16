import React from "react";
import { Navigate } from "react-router-dom";

export default function PrivateRoute({ children }) {
  const userRole = localStorage.getItem("userRole");
  console.log("🔐 PrivateRoute check:", userRole);

  if (!userRole) {
    // belum login, arahkan ke halaman login
    return <Navigate to="/login" replace />;
  }

  if (userRole === "admin") {
    // kalau admin, jangan bisa buka POS
    return <Navigate to="/admin" replace />;
  }

  return children;
}
