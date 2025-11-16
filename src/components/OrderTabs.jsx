// src/components/OrderTabs.jsx
import React from "react";

export default function OrderTabs({ activeTab, setActiveTab }) {
  return (
    <div className="flex items-center bg-white p-2 rounded-xl shadow-sm w-full max-w-[300px] mb-4">
      {["Dine In", "Take Away"].map((tab) => (
        <button
          key={tab}
          onClick={() => setActiveTab(tab)}
          className={`flex-1 py-2 rounded-lg text-sm font-medium transition-all duration-300 ${
            activeTab === tab
              ? "bg-blue-600 text-white shadow-md"
              : "text-gray-600 hover:bg-gray-100"
          }`}
        >
          {tab}
        </button>
      ))}
    </div>
  );
}
