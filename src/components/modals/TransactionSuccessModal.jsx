// pos_frontend/src/components/modals/TransactionSuccessModal.jsx
import React from "react";

const TransactionSuccessModal = ({ isOpen, onClose, onPrint, orderData }) => {
  if (!isOpen || !orderData) return null; // pastikan cuma render kalau ada data

  const {
    orderNumber,
    orderDate,
    customerName,
    orderType,
    tableNumber,
    items = [],
    subtotal = 0,
    tax = 0,
    total = 0,
    received = 0,
    change = 0,
  } = orderData;

  const formatRupiah = (num) => `Rp ${Number(num).toLocaleString("id-ID")}`;
  const isDineIn =
    String(orderType ?? "").toLowerCase().replace(/[\s-_]+/g, "") === "dinein";

  return (
    <div className="fixed inset-0 bg-[#F5F6FA]/70 flex items-center justify-center z-50">
      <div className="bg-white w-[610px] rounded-[20px] shadow-[0_10px_30px_rgba(0,0,0,0.08)] border border-[#EBEBEB] relative flex flex-col items-center px-10 py-10 animate-fade-up">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-7 text-gray-500 hover:text-gray-800 text-2xl leading-none"
        >
          ×
        </button>

        {/* Title */}
        <h2 className="text-[20px] font-semibold text-center text-black mb-6">
          Transaction Success
        </h2>

        {/* Receipt Card */}
        <div className="relative bg-[#F9FAFB] rounded-[12px] border border-[#E5E7EB] w-[360px] p-5 shadow-[0_4px_12px_rgba(0,0,0,0.04)]">
          <div className="absolute -left-2 top-1/2 w-4 h-4 bg-white border border-[#E5E7EB] rounded-full -translate-y-1/2"></div>
          <div className="absolute -right-2 top-1/2 w-4 h-4 bg-white border border-[#E5E7EB] rounded-full -translate-y-1/2"></div>

          {/* Order Info */}
          <div className="text-[11px] text-gray-600 leading-5 mb-3">
            <p>
              No Order{" "}
              <span className="font-medium text-gray-800">{orderNumber}</span>
            </p>
            <p>Order Date {orderDate}</p>
            <p>Customer Name {customerName}</p>
            {isDineIn ? <p>Dine-in – {tableNumber}</p> : <p>Take Away</p>}
          </div>

          <hr className="border-t border-gray-200 mb-2" />

          {/* Item List */}
          {items.map((item, i) => (
            <div key={i} className="mb-2">
              <div className="flex justify-between text-sm font-medium text-gray-900">
                <span>{item.name}</span>
                <span>{formatRupiah(item.price)}</span>
              </div>
              <p className="text-gray-500 text-xs">
                {item.qty} x {formatRupiah(item.price)}
              </p>
            </div>
          ))}

          <div className="border-t border-dotted border-gray-300 my-3"></div>

          {/* Subtotal & Tax */}
          <div className="space-y-1 text-sm text-gray-700">
            <div className="flex justify-between">
              <span>Sub Total</span>
              <span>{formatRupiah(subtotal)}</span>
            </div>
            <div className="flex justify-between">
              <span>Tax</span>
              <span>{formatRupiah(tax)}</span>
            </div>
          </div>

          <div className="border-t border-dotted border-gray-300 my-3"></div>

          {/* Total */}
          <div className="flex justify-between text-gray-900 text-base font-semibold mb-2">
            <span>Total</span>
            <span>{formatRupiah(total)}</span>
          </div>

          {/* Received & Change */}
          <div className="mt-2 space-y-1 text-sm text-gray-700">
            <div className="flex justify-between items-center">
              <span className="text-gray-600">Diterima</span>
              <span className="font-medium text-gray-800">
                {formatRupiah(received)}
              </span>
            </div>

            <div className="flex justify-between items-center">
              <span className="text-gray-600">Kembalian</span>
              <span
                className={`font-medium ${
                  change < 0 ? "text-red-500" : "text-gray-800"
                }`}
              >
                {change < 0
                  ? `Kurang bayar ${formatRupiah(Math.abs(change))}`
                  : formatRupiah(change)}
              </span>
            </div>
          </div>
        </div>

        {/* Print Button */}
        <button
          onClick={onPrint}
          className="mt-6 w-[360px] bg-[#2563EB] text-white text-sm font-medium py-3 rounded-md hover:bg-[#1e4fd9] transition"
        >
          Print Struk
        </button>
      </div>
    </div>
  );;
};

export default TransactionSuccessModal
