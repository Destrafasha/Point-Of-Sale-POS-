import React from "react";
import { X, Search } from "lucide-react";

export default function MenuModal({ title, data = [], onClose }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm">
      <div className="bg-white w-[480px] rounded-[14px] shadow-2xl p-6 relative animate-fadeIn">
        {/* === HEADER === */}
        <div className="flex justify-between items-center mb-5">
          <h2 className="text-[18px] font-semibold text-[#111827]">
            {title}
          </h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-full transition-all"
          >
            <X size={20} className="text-gray-600" />
          </button>
        </div>

        {/* === SEARCH BAR === */}
        <div className="relative mb-4">
          <Search
            size={16}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-[#9CA3AF]"
          />
          <input
            type="text"
            placeholder="Enter the keyword here..."
            className="w-full pl-9 pr-3 py-2 border border-[#E5E7EB] rounded-[10px] 
            text-[14px] text-[#374151] focus:ring-2 focus:ring-[#2563EB] outline-none"
          />
        </div>

        {/* === TABLE === */}
        <div className="border border-[#E5E7EB] rounded-[10px] overflow-hidden">
          <table className="w-full text-[14px] text-[#374151]">
            <thead className="bg-[#F9FAFB] border-b border-[#E5E7EB]">
              <tr>
                <th className="py-2.5 px-4 text-left font-medium">Menu Name</th>
                <th className="py-2.5 px-4 text-left font-medium">Total Sales</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F3F4F6]">
              {data.length > 0 ? (
                data.map((item, i) => (
                  <tr key={i} className="hover:bg-[#F9FAFB] transition-all">
                    <td className="py-2.5 px-4">{item.menu_name || item.name}</td>
                    <td className="py-2.5 px-4 font-medium text-[#111827]">
                      {item.total_sales || item.sales || 0}
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td
                    colSpan={2}
                    className="py-4 text-center text-[#9CA3AF] italic"
                  >
                    No data available
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
