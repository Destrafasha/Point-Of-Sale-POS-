// src/components/Topbar.jsx
import React, { useEffect, useState } from "react";
import { FiSearch, FiArchive, FiLogOut } from "react-icons/fi";
import { useNavigate } from "react-router-dom";
import axios from "axios";

export default function Topbar({ onOpenArchive }) {
  const navigate = useNavigate();
  const [user, setUser] = useState({
    username: "John Doe",
    role: "Cashier",
  });

  const API_BASE = import.meta.env.VITE_API_BASE || "http://localhost:8000";
  const token = localStorage.getItem("token");

  // ✅ Ambil data user dari localStorage saat pertama kali render
  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, []);

  const handleLogout = async () => {
    try {
      await axios.post(`${API_BASE}/api/auth/logout`, {}, {
        headers: token ? { Authorization: `Bearer ${token}` } : {},
      });
      localStorage.removeItem("token"); // pastikan ini sesuai token kamu
      localStorage.removeItem("user");  // hapus data user juga
      navigate("/login");
    } catch (err) {
      console.error("❌ Logout error:", err);
      const msg =
        err?.response?.data?.message ||
        (err?.response?.status === 400
          ? "Error Logout."
          : "Failed to connect to server.");
      setMessage(msg);
    }
  };

  return (
    <header
      className="fixed top-0 left-[80px] w-[calc(100%-80px)] h-[64px]
      bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-700
      z-30 flex items-center justify-between px-6 transition-colors duration-300"
    >
      {/* 🔍 Search Box */}
      <div className="flex items-center gap-4">
        <div className="relative">
          <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 dark:text-gray-500" />
          <input
            className="pl-10 pr-4 h-[42px] w-[500px] rounded-[10px]
              border border-gray-200 dark:border-gray-700
              bg-white dark:bg-gray-800
              text-sm text-gray-800 dark:text-gray-100
              placeholder-gray-400 dark:placeholder-gray-500
              focus:ring-2 focus:ring-blue-500/20 outline-none
              transition-colors duration-300"
            placeholder="Enter the keyword here..."
          />
        </div>
      </div>

      {/* 📦 Order Archive + Profile + Logout */}
      <div className="flex items-center gap-6">
        <button
          onClick={onOpenArchive}
          className="text-sm text-gray-600 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 flex items-center gap-2 transition-colors duration-300"
        >
          <FiArchive /> <span>Order Archive</span>
        </button>

        {/* Profile */}
        <div className="flex items-center gap-3">
          <div
            className="w-9 h-9 rounded-full bg-gray-200 dark:bg-gray-700 
            flex items-center justify-center text-sm text-gray-800 dark:text-gray-200 
            transition-colors duration-300"
          >
            {user.username ? user.username.charAt(0).toUpperCase() : "?"}
          </div>
          <div className="text-sm">
            <div className="font-medium text-gray-700 dark:text-gray-100">
              {user.username || "John Doe"}
            </div>
            <div className="text-xs text-gray-400 dark:text-gray-500 capitalize">
              {user.role || "Cashier"}
            </div>
          </div>
        </div>

        {/* Logout Button */}
        <button
          onClick={handleLogout}
          className="p-2 rounded-md text-gray-600 dark:text-gray-300 
            hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 
            transition-all duration-200"
          title="Logout"
        >
          <FiLogOut size={18} />
        </button>
      </div>
    </header>
  );
}