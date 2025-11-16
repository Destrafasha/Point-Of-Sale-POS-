import React from "react";

/**
 * ModalWrapper
 * - children: isi modal
 * - open: boolean
 * - onClose: () => void
 * - width: tailwind width class (default "max-w-md")
 */
export default function ModalWrapper({ open, onClose, children, width = "max-w-md" }) {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-[9999] flex items-center justify-center px-4">
      {/* overlay */}
      <div
        className="absolute inset-0 bg-black/40 backdrop-blur-sm"
        onClick={onClose}
      />
      {/* modal card */}
      <div
        className={`relative z-10 w-full ${width} bg-white rounded-2xl shadow-xl overflow-hidden transform transition-all`}
        role="dialog"
        aria-modal="true"
      >
        {children}
      </div>
    </div>
  );
}
