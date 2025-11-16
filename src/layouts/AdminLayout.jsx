import React, { useState, useEffect } from "react";
import { Outlet } from "react-router-dom";
import AdminSidebar from "../components/admin/AdminSidebar";
import AdminTopbar from "../components/admin/AdminTopbar";

export default function AdminLayout() {
  const [theme, setTheme] = useState(() => localStorage.getItem("theme") || "light");

  useEffect(() => {
    document.documentElement.classList.remove("light", "dark");
    document.documentElement.classList.add(theme);
    localStorage.setItem("theme", theme);
  }, [theme]);

  return (
    <div className="flex min-h-screen bg-gray-50 dark:bg-gray-950 text-gray-900 dark:text-gray-100 transition-colors duration-300">
      {/* ===== Sidebar Kiri ===== */}
      <div className="fixed top-0 left-0 w-[80px] h-screen bg-[#0B0E14] dark:bg-gray-900 shadow-[2px_0_4px_rgba(0,0,0,0.08)] z-40">
        <AdminSidebar />
      </div>

      {/* ===== Area Kanan ===== */}
      <div className="flex flex-col flex-1 ml-[80px] min-h-screen transition-colors duration-300">
        {/* ===== Topbar ===== */}
        <div
          className="fixed top-0 left-[80px] w-[calc(100%-80px)] h-[64px]
          bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-700 
          z-30 flex items-center px-6 transition-colors duration-300"
        >
          <AdminTopbar />
        </div>

        {/* ===== Konten Utama ===== */}
        <main
  className="relative mt-[64px] p-6 bg-gray-50 dark:bg-gray-950 
  min-h-[calc(100vh-64px)] 
  overflow-y-auto overflow-x-hidden
  transition-colors duration-300"
>

          <Outlet />
        </main>
      </div>
    </div>
  );
}
