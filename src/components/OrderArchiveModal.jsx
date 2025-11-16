// pos_frontend/src/components/OrderArchiveModal.jsx
import React, { useState, useEffect, useMemo } from "react";
import axios from "axios";
import { ChevronRight, ChevronLeft, Search } from "lucide-react";
import OrderDetailModal from "./OrderDetailModal";

export default function OrderArchiveModal({ open, onClose }) {
  const [orders, setOrders] = useState([]);
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterType, setFilterType] = useState("");
  const [error, setError] = useState("");
  const API_BASE = import.meta.env.VITE_API_BASE || "http://localhost:8000";

  // 🔄 Fetch data order
  useEffect(() => {
    if (!open) return;
    const fetchOrders = async () => {
  try {
    const token = localStorage.getItem("token");
    if (!token) {
      setError("⚠️ Token tidak ditemukan. Silakan login ulang.");
      return;
    }

    const res = await axios.get(`${API_BASE}/api/reports/sales`, {
      headers: { Authorization: `Bearer ${token}` },
    });

    // ✅ Pastikan format datanya array
    const data = res.data.order;

    const mapped = data.map((o) => ({
      id: o.id,
      orderNo: o.order_no,
      orderType: o.order_type?.toLowerCase(),
      customerName: o.customer_name || "-",
      tableNumber: o.meja || "-",
      total: o.grand_total || o.total || 0,
      date: new Date(o.created_at).toLocaleString("id-ID", {
        day: "2-digit",
        month: "2-digit",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
      }),
    }));

    setOrders(mapped);
    setError("");
  } catch (err) {
    console.error("❌ Gagal fetch data orders:", err);
    setError("❌ Gagal memuat data order. Coba lagi nanti.");
  }
};


    fetchOrders();
  }, [open]);

  // 🔍 Filter
  const filteredOrders = useMemo(() => {
      console.log('orders: ' + orders);
    const result = orders.filter((order) => {
      const orderNo = order?.orderNo?.toLowerCase() || "";
      const search = searchTerm?.toLowerCase() || "";
    
    const matchKeyword = search ? orderNo.includes(search) : true;
      const matchType = filterType ? order.orderType === filterType : true;
      return matchKeyword && matchType;
    });
      console.log('result:', result);
      return result;
  }, [orders, searchTerm, filterType]);

  if (!open) return null;

  // 📄 Kalau sedang buka detail order, tampilkan modal detail
  if (selectedOrder) {
    return (
      <OrderDetailModal
        orderId={selectedOrder.id}
        orderNumber={selectedOrder.orderNo}
        onBack={() => setSelectedOrder(null)}
      />
    );
  }

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 backdrop-blur-sm">
      <div className="bg-white rounded-2xl shadow-xl w-[720px] max-h-[85vh] flex flex-col overflow-hidden animate-fadeIn">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-200">
          <h2 className="text-[18px] font-semibold text-gray-800">
            Order Archive
          </h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 transition"
          >
            ✕
          </button>
        </div>

        {/* Search Bar */}
        <div className="flex items-center gap-2 px-6 py-3 border-b border-gray-100 bg-gray-50">
          <div className="relative flex-1">
            <Search
              size={16}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
            />
            <input
              type="text"
              placeholder="Enter the keyword here..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-9 pr-3 py-2 border border-gray-300 rounded-lg text-sm text-gray-700 focus:ring-2 focus:ring-blue-500 outline-none"
            />
          </div>
          <select
            value={filterType}
            onChange={(e) => setFilterType(e.target.value)}
            className="border border-gray-300 rounded-lg px-3 py-2 text-sm text-gray-700 focus:ring-2 focus:ring-blue-500 outline-none"
          >
            <option value="">Select type order</option>
            <option value="dine_in">Dine-in</option>
            <option value="take_away">Take Away</option>
          </select>
          <button
            className="px-5 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-sm font-medium transition"
          >
            Search
          </button>
        </div>

        {/* Error Message */}
        {error && (
          <div className="px-6 py-3 bg-red-50 text-red-600 text-sm border-b border-red-200">
            {error}
          </div>
        )}

        {/* Order List */}
        <div className="flex-1 overflow-y-auto px-6 py-3">
          {filteredOrders.length > 0 ? (
            filteredOrders.map((order, i) => (
              <div
                key={i}
                className="flex justify-between items-center px-3 py-3 mb-2 border border-gray-200 rounded-xl hover:shadow-sm transition cursor-pointer"
                onClick={() => setSelectedOrder(order)}
              >
                <div>
                  <div className="flex items-center gap-2 text-sm text-gray-700 mb-1">
                    <span className="font-medium">
                      No Order {order.orderNo}
                    </span>
                    <span className="px-2 py-0.5 bg-gray-100 rounded text-xs text-gray-600">
                      {order.orderType === "dine_in" ? "Dine-in" : "Take Away"}
                    </span>
                    <span className="text-gray-500">{order.customerName}</span>
                    <span className="text-gray-500">{order.tableNumber}</span>
                  </div>
                  <p className="font-semibold text-gray-900 text-[15px]">
                    Rp {order.total.toLocaleString("id-ID")}
                  </p>
                </div>
                <div className="flex items-center gap-3 text-xs text-gray-500">
                  <span>{order.date}</span>
                  <ChevronRight size={18} className="text-blue-500" />
                </div>
              </div>
            ))
          ) : (
            <p className="text-center text-gray-400 text-sm py-6">
              No archived orders found
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
