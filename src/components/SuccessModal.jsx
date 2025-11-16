import React from "react";
import Modal from "./Modal";

export default function SuccessModal({ show, onClose }) {
  return (
    <Modal show={show} onClose={onClose}>
      <div className="text-center py-6">
        <div className="text-green-500 text-6xl mb-3">✓</div>
        <h2 className="text-xl font-semibold mb-2">Transaction Successful!</h2>
        <p className="text-gray-500">Your payment has been completed.</p>
        <button
          onClick={onClose}
          className="mt-5 bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg"
        >
          OK
        </button>
      </div>
    </Modal>
  );
}
