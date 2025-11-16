import React, { useState } from "react";

export default function AddToCartModal({ open, item, onClose, onAdd }) {
  const [qty, setQty] = useState(1);
  const [note, setNote] = useState("");

  if (!open || !item) return null;

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
      <div className="bg-white rounded-2xl shadow-xl w-[400px] p-6 relative animate-fadeIn">
        {/* Tombol Tutup */}
        <button
          onClick={onClose}
          className="absolute top-3 right-3 text-gray-400 hover:text-gray-600 text-xl"
        >
          ✕
        </button>

        {/* Gambar */}
        <div className="h-40 mb-4 overflow-hidden rounded-lg bg-gray-100">
          <img
            src={item.image}
            alt={item.name}
            className="w-full h-full object-cover"
          />
        </div>

        {/* Nama & Harga */}
        <h2 className="text-lg font-semibold text-gray-800">{item.name}</h2>
        <p className="text-gray-500 text-sm mt-1">{item.description}</p>
        <p className="text-blue-600 font-bold mt-2 text-lg">
          Rp {item.price.toLocaleString("id-ID")}
        </p>

        {/* Jumlah */}
        <div className="flex items-center justify-between mt-4">
          <span className="text-gray-700 text-sm font-medium">Quantity</span>
          <div className="flex items-center gap-3">
            <button
              onClick={() => setQty((q) => (q > 1 ? q - 1 : 1))}
              className="w-8 h-8 rounded-md bg-gray-200 text-lg font-bold hover:bg-gray-300 transition"
            >
              -
            </button>
            <span className="min-w-[20px] text-center font-medium text-gray-700">
              {qty}
            </span>
            <button
              onClick={() => setQty((q) => q + 1)}
              className="w-8 h-8 rounded-md bg-blue-600 text-white text-lg font-bold hover:bg-blue-700 transition"
            >
              +
            </button>
          </div>
        </div>

        {/* Input Catatan */}
        <label className="block mt-4 text-sm font-medium text-gray-700">
          Add Note (optional)
        </label>
        <textarea
          className="w-full border rounded-lg p-2 text-sm mt-1 focus:ring-2 focus:ring-blue-500 outline-none"
          placeholder="Example: no chili, extra sauce..."
          value={note}
          onChange={(e) => setNote(e.target.value)}
        />

        {/* Tombol Submit */}
        <button
          onClick={() => {
            onAdd(item, qty, note);
            setQty(1);
            setNote("");
          }}
          className="w-full mt-5 py-2.5 rounded-lg bg-blue-600 text-white font-semibold hover:bg-blue-700 transition-all"
        >
          Submit
        </button>
      </div>
    </div>
  );
}

