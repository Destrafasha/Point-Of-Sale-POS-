import React, { useState } from "react";
import axios from "axios";
import { Trash2, Edit3 } from "lucide-react";
import TransactionSuccessModal from "./modals/TransactionSuccessModal";

export default function Cart({
  cartItems,
  activeTab,
  setActiveTab,
  onPay,
  onRemove,
  onIncrease,
  onDecrease,
  onEdit,
}) {
  const [selectedNominal, setSelectedNominal] = useState(null);
  const [manualNominal, setManualNominal] = useState("");
  const [loading, setLoading] = useState(false);
  const [customerName, setCustomerName] = useState(""); // ✅ nama customer
  const [tableNumber, setTableNumber] = useState("01"); // ✅ nomor meja

  const [orderData, setOrderData] = useState(null);
  const [isSuccessModalOpen, setIsSuccessModalOpen] = useState(false);

  const subtotal = cartItems.reduce((acc, item) => acc + item.price * item.qty, 0);
  const tax = Math.round(subtotal * 0.1);
  const total = subtotal + tax;

  const handleNominalClick = (value) => {
    setSelectedNominal(value);
    setManualNominal("");
  };

  const handleManualChange = (e) => {
    setManualNominal(e.target.value);
    setSelectedNominal(null);
  };

  const handlePayClick = async () => {
    if (cartItems.length === 0) return;
    setLoading(true);

    try {
      const token = localStorage.getItem("token");
      const uangDiterima = Number(selectedNominal || manualNominal || total);
      const kembalian = uangDiterima - total;

      const payload = {
        order_no: `ORD-${Date.now()}`,
        jenis: activeTab === "Dine In" ? "dine_in" : "take_away",
        customer_name: customerName || "Customer", // ✅ ambil dari input
        table_number: activeTab === "Dine In" ? tableNumber : "-",
        items: cartItems.map((item) => ({
          menu_id: item.id,
          quantity: item.qty,
          notes: item.note || "",
        })),
        uang_diterima: uangDiterima,
      };

      const res = await axios.post("http://localhost:8000/api/orders", payload, {
        headers: token ? { Authorization: `Bearer ${token}` } : {},
      });

      console.log("✅ Order berhasil dibuat:", res.data);

      setOrderData({
        orderNumber: payload.order_no,
        orderDate: new Date().toLocaleString("id-ID"),
        customerName: payload.customer_name,
        orderType: activeTab,
        tableNumber: payload.table_number,
        items: cartItems,
        subtotal,
        tax,
        total,
        received: uangDiterima,
        change: kembalian,
      });

      setIsSuccessModalOpen(true);
      onPay();
      setSelectedNominal(null);
      setManualNominal("");
      setCustomerName(""); // reset nama
      setTableNumber("01"); // reset meja
    } catch (err) {
      console.error("❌ Gagal membuat order:", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {/* ✅ Transaction Success Modal */}
      {isSuccessModalOpen && (
        <TransactionSuccessModal
          isOpen={isSuccessModalOpen}
          onClose={() => setIsSuccessModalOpen(false)}
          onPrint={() => window.print()}
          orderData={orderData}
        />
      )}

      <div className="bg-white rounded-2xl shadow-sm p-4 flex flex-col h-full transition-all duration-300 border border-gray-200">
        {/* HEADER */}
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-gray-800">List Pesanan</h2>
          <p className="text-xs text-gray-500">
            No Order: {orderData ? orderData.orderNumber : "ORDR#1234567890"}
          </p>
        </div>

        {/* TABS */}
        <div className="flex gap-2 mb-4">
          {["Dine In", "Take Away"].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`flex-1 py-2 rounded-md text-sm font-medium transition-colors ${
                activeTab === tab
                  ? "bg-blue-600 text-white"
                  : "bg-gray-100 text-gray-600 hover:bg-gray-200"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* CUSTOMER INFO */}
        <div className="grid grid-cols-2 gap-2 mb-4">
          <input
            type="text"
            value={customerName}
            onChange={(e) => setCustomerName(e.target.value)}
            placeholder="Customer Name"
            className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
           {activeTab === "Dine In" && (
            <select className="w-full border border-gray-300 rounded-md px-2 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500">
               <option>No.Table</option>
               <option>01</option>
               <option>02</option>
               <option>03</option>
            </select>
           )}
        </div>

        {/* CART LIST */}
        <div className="flex-1 overflow-y-auto space-y-4 custom-scrollbar pr-1">
          {cartItems.length === 0 ? (
            <p className="text-center text-gray-400 mt-10">No Menu Selected</p>
          ) : (
            cartItems.map((item, i) => (
              <div
                key={i}
                className="relative bg-white border border-gray-200 rounded-xl p-3 shadow-sm"
              >
                <button
                  onClick={() => onRemove(item)}
                  className="absolute top-2 right-2 text-gray-400 hover:text-red-500"
                >
                  <Trash2 size={16} />
                </button>

                <div className="flex items-center gap-3">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-12 h-12 object-cover rounded-md"
                  />
                  <div className="flex-1">
                    <p className="font-medium text-gray-800">{item.name}</p>
                    <p className="text-xs text-gray-500">
                      Rp {item.price.toLocaleString()}
                    </p>
                    <button
                      onClick={() => onEdit(item)}
                      className="text-xs text-blue-600 flex items-center gap-1 mt-1 hover:underline"
                    >
                      <Edit3 size={12} />
                    </button>
                  </div>
                </div>

                <div className="flex items-center justify-end gap-2 mt-2">
                  <button
                    onClick={() => onDecrease(item)}
                    className="w-6 h-6 flex items-center justify-center rounded border border-gray-300 text-gray-600 hover:bg-gray-100"
                  >
                    -
                  </button>
                  <span className="text-sm font-medium">{item.qty}</span>
                  <button
                    onClick={() => onIncrease(item)}
                    className="w-6 h-6 flex items-center justify-center rounded border border-gray-300 text-gray-600 hover:bg-gray-100"
                  >
                    +
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        {/* CART SUMMARY */}
        {cartItems.length > 0 && (
          <div className="relative mt-4">
            <div className="relative bg-[#F7F7F7] rounded-[16px] shadow-[0_4px_12px_rgba(0,0,0,0.05)] p-4 w-full">
              <div className="absolute -left-2 top-1/2 w-4 h-4 bg-white border border-gray-300 rounded-full -translate-y-1/2"></div>
              <div className="absolute -right-2 top-1/2 w-4 h-4 bg-white border border-gray-300 rounded-full -translate-y-1/2"></div>

              <div className="flex justify-between text-sm mb-1 text-gray-600">
                <span>Sub Total</span>
                <span>Rp {subtotal.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-sm mb-1 text-gray-600">
                <span>Tax</span>
                <span>Rp {tax.toLocaleString()}</span>
              </div>
              <hr className="border-t border-dashed border-gray-300 my-2" />
              <div className="flex justify-between text-base font-bold text-gray-900">
                <span>Total</span>
                <span>Rp {total.toLocaleString()}</span>
              </div>
            </div>

            {total >= 50000 && (
              <div className="mt-4 space-y-3">
                <p className="text-sm font-medium text-gray-700">Select Nominal</p>
                <div className="flex gap-2">
                  {[50000, 75000, 100000].map((value) => (
                    <button
                      key={value}
                      onClick={() => handleNominalClick(value)}
                      className={`flex-1 py-2 rounded-md border text-sm font-medium transition-all duration-150 ${
                        selectedNominal === value
                          ? "bg-blue-600 text-white border-blue-600"
                          : "border-gray-300 text-gray-700 hover:bg-blue-50"
                      }`}
                    >
                      Rp {value.toLocaleString()}
                    </button>
                  ))}
                </div>

                <input
                  type="number"
                  value={manualNominal}
                  onChange={handleManualChange}
                  placeholder="Enter Nominal Here..."
                  className="w-full border border-gray-300 rounded-md py-2 text-center text-sm focus:ring-2 focus:ring-blue-500 focus:outline-none"
                />
              </div>
            )}
          </div>
        )}

        {/* PAY BUTTON */}
        <button
          onClick={handlePayClick}
          disabled={cartItems.length === 0 || loading}
          className={`w-full mt-4 py-3 rounded-md font-medium text-white transition-colors ${
            cartItems.length === 0
              ? "bg-gray-300 cursor-not-allowed"
              : "bg-blue-600 hover:bg-blue-700"
          }`}
        >
          {loading ? "Processing..." : "Pay"}
        </button>
      </div>
    </>
  );
}