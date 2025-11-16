import React from "react";
import { Navigate } from "react-router-dom";

export default function AdminRoute({ children }) {
  const userRole = localStorage.getItem("userRole");
  console.log("🛡 AdminRoute check:", userRole);

  if (userRole !== "admin") {
    return <Navigate to="/login" replace />;
  }

  return children;
}