// src/components/admin/StatCard.jsx
import React from "react";

export default function StatCard({ title, value, icon: Icon, onClick }) {
  return (
    <div
      onClick={onClick}
      className={`bg-white border border-[#E5E7EB] rounded-[12px] 
      h-[100px] px-6 py-4 flex flex-col justify-between transition-all duration-200
      shadow-[0_1px_4px_rgba(0,0,0,0.05)]
      ${onClick ? "cursor-pointer hover:shadow-md hover:bg-[#F9FAFB]" : "cursor-default"}`}
    >
      {/* Title */}
      <p className="text-[13.5px] font-medium text-[#6B7280] mb-1">{title}</p>

      {/* Icon kiri & angka kanan lebih rapat */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div
            className="flex items-center justify-center w-[30px] h-[30px] 
            rounded-md bg-[#EEF4FF] text-[#2563EB]"
          >
            <Icon size={17} strokeWidth={2} />
          </div>
          <h2 className="text-[18px] font-semibold text-[#111827] leading-tight">
            {value}
          </h2>
        </div>
      </div>
    </div>
  );
}