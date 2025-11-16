import React from "react";

const TransactionDetailModal = ({ isOpen, onClose, orderData }) => {
  if (!isOpen || !orderData) return null;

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

  const formatRupiah = (num) => `Rp ${Number(num || 0).toLocaleString("id-ID")}`;
  const isDineIn =
    String(orderType ?? "").toLowerCase().replace(/[\s-_]+/g, "") === "dinein";

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-[2px] flex items-center justify-center z-50">
      <div className="bg-white dark:bg-[#0B1220] w-[610px] rounded-[20px] shadow-[0_10px_30px_rgba(0,0,0,0.1)] border border-[#E5E7EB] dark:border-gray-700 relative flex flex-col items-center px-10 py-10 animate-fade-up">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-7 text-gray-400 hover:text-gray-800 dark:hover:text-gray-200 text-2xl leading-none"
        >
          ×
        </button>

        {/* Title */}
        <h2 className="text-[20px] font-semibold text-center text-[#0F172A] dark:text-gray-100 mb-6">
          Transaction Detail
        </h2>

        {/* Receipt Card */}
        <div className="relative bg-[#F9FAFB] dark:bg-[#111827] rounded-[12px] border border-[#E2E8F0] dark:border-gray-700 w-[360px] p-5 shadow-[0_4px_12px_rgba(0,0,0,0.05)]">
          <div className="absolute -left-2 top-1/2 w-4 h-4 bg-white dark:bg-[#0B1220] border border-[#E5E7EB] dark:border-gray-700 rounded-full -translate-y-1/2"></div>
          <div className="absolute -right-2 top-1/2 w-4 h-4 bg-white dark:bg-[#0B1220] border border-[#E5E7EB] dark:border-gray-700 rounded-full -translate-y-1/2"></div>

          {/* Order Info */}
          <div className="text-[11.5px] text-gray-600 dark:text-gray-300 leading-5 mb-3">
            <p>
              No Order{" "}
              <span className="font-medium text-gray-800 dark:text-gray-100">
                {orderNumber}
              </span>
            </p>
            <p>Order Date {orderDate}</p>
            <p>Customer Name {customerName}</p>
            {isDineIn ? (
              <p>Dine-in – {tableNumber || "No Table"}</p>
            ) : (
              <p>Take Away</p>
            )}
          </div>

          <hr className="border-t border-gray-200 dark:border-gray-700 mb-2" />

          {/* Item List */}
          {orderData.items.map((item, i) => (
           <div
             key={i}
             className="flex justify-between text-[13.5px] mb-2 text-[#0F172A] dark:text-gray-100"
          >
            <div>
             <p className="font-medium">{item.menu_name}</p>
             <p className="text-[12px] text-[#64748B] dark:text-gray-400">
               {item.qty} x Rp {Number(item.price_each).toLocaleString("id-ID")}
            </p>
        </div>
        <p>Rp {Number(item.subtotal).toLocaleString("id-ID")}</p>
      </div>
   ))}
          <div className="border-t border-dotted border-gray-300 dark:border-gray-600 my-3"></div>

          {/* Subtotal & Tax */}
          <div className="space-y-1 text-sm text-gray-700 dark:text-gray-300">
            <div className="flex justify-between">
              <span>Sub Total</span>
              <span>{formatRupiah(subtotal)}</span>
            </div>
            <div className="flex justify-between">
              <span>Tax</span>
              <span>{formatRupiah(tax)}</span>
            </div>
          </div>

          <div className="border-t border-dotted border-gray-300 dark:border-gray-600 my-3"></div>

          {/* Total */}
          <div className="flex justify-between text-gray-900 dark:text-gray-100 text-base font-semibold mb-2">
            <span>Total</span>
            <span>{formatRupiah(total)}</span>
          </div>

          {/* Received & Change */}
          <div className="mt-2 space-y-1 text-sm text-gray-700 dark:text-gray-300">
            <div className="flex justify-between items-center">
              <span>Diterima</span>
              <span>{formatRupiah(received)}</span>
            </div>
            <div className="flex justify-between items-center">
              <span>Kembalian</span>
              <span
                className={`font-medium ${
                  change < 0 ? "text-red-500" : "text-gray-800 dark:text-gray-100"
                }`}
              >
                {change < 0
                  ? `Kurang bayar ${formatRupiah(Math.abs(change))}`
                  : formatRupiah(change)}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TransactionDetailModal;