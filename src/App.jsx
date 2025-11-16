// src/App.jsx
import React from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import MainLayout from "./layouts/MainLayout";
import Cashier from "./pages/Cashier";
import SalesReport from "./pages/SalesReport";
import Settings from "./pages/Settings";

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<MainLayout />}>
          <Route index element={<Cashier />} />
          <Route path="cashier" element={<Cashier />} />
          <Route path="sales-report" element={<SalesReport />} />
          <Route path="settings" element={<Settings />} />
        </Route>

        {/* fallback */}
        <Route path="*" element={<Navigate to="/cashier" replace />} />
      </Routes>
    </Router>
  );
}