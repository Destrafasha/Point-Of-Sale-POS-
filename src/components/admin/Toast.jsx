import React, { useEffect, useState } from "react";

export default function Toast({ type = "success", message, onClose }) {
  const [open, setOpen] = useState(true);

  useEffect(() => {
    const t = setTimeout(() => setOpen(false), 2000);
    const t2 = setTimeout(() => onClose?.(), 2600);
    return () => {
      clearTimeout(t);
      clearTimeout(t2);
    };
  }, [onClose]);

  return (
    <div
      className={`pointer-events-none fixed right-6 top-24 z-[55] transition-all ${
        open ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-2"
      }`}
    >
      <div className="w-[420px] bg-white border border-[#E5E7EB] rounded-xl shadow-md overflow-hidden">
        <div className="flex items-center gap-3 px-4 py-3">
          <span className="inline-flex w-5 h-5 items-center justify-center rounded-full bg-green-100">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none">
              <path d="M20 7L9 18l-5-5" stroke="#16a34a" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </span>
          <p className="text-sm text-gray-800">{message}</p>
          <button
            onClick={onClose}
            className="ml-auto text-gray-400 hover:text-gray-600 pointer-events-auto"
          >
            ×
          </button>
        </div>
      </div>
    </div>
  );
}
