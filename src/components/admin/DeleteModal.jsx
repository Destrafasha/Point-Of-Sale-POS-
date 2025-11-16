import React from "react";

export default function DeleteModal({ name, onCancel, onConfirm }) {
  return (
    <div className="fixed inset-0 z-[60]">
      <div className="absolute inset-0 bg-black/40" />
      <div className="absolute inset-0 flex items-center justify-center p-4">
        <div className="w-full max-w-md bg-white rounded-2xl shadow-xl p-6">
          <div className="mx-auto mb-4 w-12 h-12 rounded-full bg-red-50 flex items-center justify-center">
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none">
              <path d="M3 6h18M8 6l1-2h6l1 2m-1 0v12a2 2 0 0 1-2 2H9a2 2 0 0 1-2-2V6h10Z" stroke="#ef4444" strokeWidth="1.6"/>
            </svg>
          </div>
          <h3 className="text-center text-lg font-semibold mb-1">
            Are you sure want to delete
          </h3>
          <p className="text-center text-sm text-gray-500 mb-6">“{name}”?</p>
          <div className="flex gap-3">
            <button
              onClick={onCancel}
              className="flex-1 h-11 rounded-xl border border-[#E5E7EB] hover:bg-gray-50"
            >
              Cancel
            </button>
            <button
              onClick={onConfirm}
              className="flex-1 h-11 rounded-xl bg-[#EF4444] text-white hover:bg-[#DC2626]"
            >
              Delete
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
