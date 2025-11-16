// src/componjsxents/MenuList.
import React from "react";
import MenuItemCard from "./MenuItemCard";

export default function MenuList({ items, onSelect }) {
  return (
    <div className="grid grid-cols-[repeat(auto-fill,210px)] gap-x-[18px] gap-y-[24px]">
      {items.map((it) => (
        <MenuItemCard key={it.id} item={it} onClick={onSelect} />
      ))}
    </div>
  );
}
