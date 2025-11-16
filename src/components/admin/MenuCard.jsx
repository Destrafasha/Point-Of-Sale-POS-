import React from "react";

export default function MenuCard({ menu, onClick }) {
  return (
    <div
      onClick={onClick}
      className="w-[210px] h-[232px] bg-white border border-[#E5E7EB] rounded-[10px] shadow-sm hover:shadow-md transition cursor-pointer"
    >
      <div className="relative w-full h-[130px]">
        <img
          src={menu.image_url}
          alt={menu.name}
          className="w-full h-full object-cover rounded-t-[10px]"
        />
        <span className="absolute top-[6px] right-[6px] bg-[#2563EB] text-white text-[12px] px-3 py-0.5 rounded-md">
          {menu.category}
        </span>
      </div>

      <div className="p-3">
        <h3 className="text-[15px] font-semibold text-[#111827] mb-1 leading-tight">
          {menu.name}
        </h3>
        <p className="text-[12px] text-[#6B7280] leading-snug mb-2">
          {menu.desc?.length > 60 ? menu.desc.slice(0, 60) + "…" : menu.desc}
        </p>
        <p className="text-[13px] text-[#2563EB] font-semibold">
          Rp {menu.price.toLocaleString("id-ID")}{" "}
          <span className="text-[#9CA3AF] font-normal">/portion</span>
        </p>
      </div>
    </div>
  );
}
