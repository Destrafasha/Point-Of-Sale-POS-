import React, { useState, useEffect } from "react";
import { Outlet } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import Topbar from "../components/Topbar";
import OrderArchiveModal from "../components/OrderArchiveModal";

export default function MainLayout() {
  const [archiveOpen, setArchiveOpen] = useState(false);
  const [archives, setArchives] = useState([]);
  const [rightPanel, setRightPanel] = useState(null);

  // 🌓 Theme system
  const [theme, setTheme] = useState(() => localStorage.getItem("theme") || "light");

  useEffect(() => {
    document.documentElement.classList.remove("light", "dark");
    document.documentElement.classList.add(theme);
    localStorage.setItem("theme", theme);
  }, [theme]);

  // 🔁 Toggle theme (untuk Settings)
  const toggleTheme = () => {
    setTheme((prev) => (prev === "light" ? "dark" : "light"));
  };

  // 🗂️ Tambah arsip baru
  const addArchive = (archive) => setArchives((prev) => [archive, ...prev]);

  // 📤 Data yang dikirim ke halaman anak (Outlet)
  const outletContext = {
    addArchive,
    archives,
    openArchive: () => setArchiveOpen(true),
    closeArchive: () => setArchiveOpen(false),
    setRightPanel,
    toggleTheme,
    currentTheme: theme,
  };

  return (
    <div className="flex min-h-screen bg-gray-50 dark:bg-gray-950 text-gray-900 dark:text-gray-100 transition-colors duration-300">
      {/* ===== Sidebar Kiri ===== */}
      <div className="fixed top-0 left-0 w-[80px] h-screen bg-white dark:bg-gray-900 border-r border-gray-200 dark:border-gray-700 shadow-sm z-40">
        <Sidebar />
      </div>

      {/* ===== Area Kanan ===== */}
      <div className="flex flex-col flex-1 ml-[80px] min-h-screen transition-colors duration-300">
        {/* ===== Topbar ===== */}
        <div
          className="fixed top-0 left-[80px] w-[calc(100%-80px)] h-[64px]
          bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-700
          z-30 flex items-center px-6 shadow-sm transition-colors duration-300"
        >
          <Topbar onOpenArchive={() => setArchiveOpen(true)} />
        </div>

        {/* ===== Konten Utama ===== */}
        <main
          className="relative bg-gray-50 dark:bg-gray-950 
           min-h-[calc(100vh-64px)] overflow-y-auto transition-colors duration-300"
        >
          {/* beri jarak aman dari Topbar */}
          <div className="flex flex-col pt-[88px] px-6 pb-8 gap-6 transition-all duration-300 min-h-full">
            {/* ===== Halaman Utama (Cashier, Settings, dll) ===== */}
            <div className="flex-1 relative z-10">
              <Outlet context={outletContext} />
            </div>

            {/* ===== Panel Kanan (Optional) ===== */}
            {rightPanel && (
              <div
                className="w-[360px] min-w-[340px] bg-white dark:bg-gray-900 
                border-l border-gray-200 dark:border-gray-700 shadow-sm 
                overflow-y-auto transition-colors duration-300"
              >
                {rightPanel}
              </div>
            )}
          </div>
        </main>
      </div>

      {/* ===== Modal Arsip ===== */}
      <OrderArchiveModal
        open={archiveOpen}
        onClose={() => setArchiveOpen(false)}
        archives={archives}
      />
    </div>
  );
}
