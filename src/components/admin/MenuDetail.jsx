import React from "react";
import { Pencil, Trash2 } from "lucide-react";

export default function MenuDetail({ menu, onEdit, onDelete }) {
  return (
    <div className="space-y-4">
      {/* Header Buttons */}
      <div className="flex items-center justify-end gap-2">
        <button
          onClick={onDelete}
          className="p-2 rounded-lg border border-[#FECACA] text-[#DC2626] hover:bg-red-50"
          title="Delete"
        >
          <Trash2 size={16} />
        </button>
        <button
          onClick={onEdit}
          className="p-2 rounded-lg border border-[#BFDBFE] text-[#2563EB] hover:bg-blue-50"
          title="Edit"
        >
          <Pencil size={16} />
        </button>
      </div>

      {/* Image Preview */}
      <img
        alt={menu.name}
        src={menu.image_url}
        className="w-full h-[180px] object-cover rounded-lg"
      />

      {/* Name */}
      <div>
        <label className="block text-sm text-[#6B7280] mb-1">Name</label>
        <input
          disabled
          value={menu.name}
          className="w-full border border-[#E5E7EB] rounded-lg px-3 py-2.5 text-sm bg-gray-50"
        />
      </div>

      {/* Category */}
      <div>
        <label className="block text-sm text-[#6B7280] mb-1">Category</label>
        <input
          disabled
          value={menu.category}
          className="w-full border border-[#E5E7EB] rounded-lg px-3 py-2.5 text-sm bg-gray-50"
        />
      </div>

      {/* Price */}
      <div>
        <label className="block text-sm text-[#6B7280] mb-1">Price</label>
        <input
          disabled
          value={`Rp ${menu.price.toLocaleString("id-ID")}`}
          className="w-full border border-[#E5E7EB] rounded-lg px-3 py-2.5 text-sm bg-gray-50"
        />
      </div>

      {/* Description */}
      {menu.description && (
        <div>
          <label className="block text-sm text-[#6B7280] mb-1">Description</label>
          <textarea
            disabled
            value={menu.description}
            rows={3}
            className="w-full border border-[#E5E7EB] rounded-lg px-3 py-2.5 text-sm bg-gray-50"
          />
        </div>
      )}
    </div>
  );
}
