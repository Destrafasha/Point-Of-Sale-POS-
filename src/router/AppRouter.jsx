// src/router/AppRouter.jsx
import React from "react";
import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";

// ===== Auth Pages =====
import Login from "../pages/Login";
import Register from "../pages/Register";
import ResetPassword from "../pages/ResetPassword";
import ConfirmResetPassword from "../pages/ConfirmResetPassword";

// ===== Kasir Pages =====
import POS from "../pages/POS";
import SalesReport from "../pages/SalesReport";
import Setting from "../pages/Setting";

// ===== Admin Pages =====
import Dashboard from "../pages/admin/Dashboard";
import Catalog from "../pages/admin/Catalog"; // ✅ Tambahkan Catalog
import Users from "../pages/admin/Users";
import Reports from "../pages/admin/Reports";
import Settings from "../pages/admin/Settings";

// ===== Layouts =====
import MainLayout from "../layouts/MainLayout"; // kasir layout
import AdminLayout from "../layouts/AdminLayout"; // admin layout

// ===== Route Guards =====
import PrivateRoute from "./PrivateRoute";
import AdminRoute from "./AdminRoute";

export default function AppRouter() {
  console.log("🛠 AppRouter Loaded");

  return (
    <Router>
      <Routes>
        {/* ===== AUTH AREA ===== */}
        <Route path="/" element={<Navigate to="/login" replace />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/reset-password" element={<ResetPassword />} />
        <Route path="/confirm-reset-password" element={<ConfirmResetPassword />} />

        {/* ===== KASIR AREA ===== */}
        <Route
          element={
            <PrivateRoute>
              <MainLayout />
            </PrivateRoute>
          }
        >
          <Route path="/pos" element={<POS />} />
          <Route path="/sales-report" element={<SalesReport />} />
          <Route path="/settings" element={<Setting />} />
        </Route>

        {/* ===== ADMIN AREA ===== */}
        <Route
          path="/admin"
          element={
            <AdminRoute>
              <AdminLayout />
            </AdminRoute>
          }
        >
          {/* Default redirect ke dashboard */}
          <Route index element={<Navigate to="dashboard" replace />} />

          {/* Admin pages */}
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="catalog" element={<Catalog />} /> {/* ✅ Tambah route Catalog */}
          <Route path="users" element={<Users />} />
          <Route path="reports" element={<Reports />} />
          <Route path="settings" element={<Settings />} />
        </Route>

        {/* ===== 404 PAGE ===== */}
        <Route
          path="*"
          element={
            <div className="flex items-center justify-center h-screen bg-gray-100 dark:bg-gray-900">
              <h1 className="text-3xl font-semibold text-gray-700 dark:text-gray-200">
                404 | Page Not Found
              </h1>
            </div>
          }
        />
      </Routes>
    </Router>
  );
}
