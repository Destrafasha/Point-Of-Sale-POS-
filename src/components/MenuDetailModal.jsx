import React from "react";
import ModalWrapper from "./modals/ModalWrapper";

export default function MenuDetailModal({ open, onClose, item = null }) {
  if (!item) return null;

  return (
    <ModalWrapper open={open} onClose={onClose} width="max-w-md">
      <div className="p-4">
        {/* Title */}
        <div className="flex justify-between items-center mb-3">
          <h2 className="text-sm font-medium text-gray-700 mx-auto">Detail Menu</h2>
          <button
            onClick={onClose}
            className="absolute right-4 top-3 text-gray-400 hover:text-gray-600"
          >
            ✕
          </button>
        </div>

        {/* Gambar */}
        <div className="rounded-xl overflow-hidden mb-4">
          <img
            src={item.image_url}
            alt={item.name}
            className="w-full h-48 object-cover"
          />
        </div>

        {/* Isi detail */}
        <div>
          {/* Kategori */}
          <span className="inline-block bg-blue-100 text-blue-700 text-xs font-medium px-2 py-0.5 rounded mb-2">
            {item.category}
          </span>

          {/* Nama menu */}
          <h3 className="text-lg font-semibold text-gray-900">
            {item.name}
          </h3>

          {/* Deskripsi */}
          <p className="text-gray-500 text-sm mt-1 leading-snug">
            {item.description}
          </p>

          {/* Harga */}
          <p className="text-blue-600 text-lg font-semibold mt-3">
            Rp {Number(item.price).toLocaleString("id-ID")}
            <span className="text-gray-500 text-sm font-normal"> /portion</span>
          </p>
        </div>
      </div>
    </ModalWrapper>
  );
}
