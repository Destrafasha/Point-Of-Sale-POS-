// pos_frontend/src/components/OrderDetailModal.jsx
import React, { useEffect, useState } from "react";
import axios from "axios";
import { ChevronLeft } from "lucide-react";

export default function OrderDetailModal({ orderId, orderNo, onBack }) {
  const [order, setOrder] = useState(null);
  const API_BASE = import.meta.env.VITE_API_BASE || "http://localhost:8000";

  useEffect(() => {
    const fetchDetail = async () => {
      try {
        const token = localStorage.getItem("token");
        const res = await axios.get(`${API_BASE}/api/orders/${orderId}`, {
          headers: { Authorization: `Bearer ${token}`},
        });
        setOrder(res.data.data);
      } catch (err) {
        console.error("❌ Gagal fetch detail order:", err);
      }
    };
    fetchDetail();
  }, [orderId]);

  if (!order) {
    return (
      <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
        <div className="bg-white rounded-2xl shadow-xl p-6 w-[600px] text-center text-gray-600">
          Loading order details...
        </div>
      </div>
    );
  }

  const { order: orderInfo, items } = order;

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 backdrop-blur-sm">
      <div className="bg-white rounded-2xl shadow-xl w-[720px] max-h-[85vh] flex flex-col overflow-hidden animate-fadeIn">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-gray-200">
          <div className="flex items-center gap-2">
            <button
              onClick={onBack}
              className="text-gray-600 hover:text-blue-600 transition flex items-center gap-1"
            >
              <ChevronLeft size={18} />
              <span className="text-sm font-medium">Back</span>
            </button>
            <h2 className="text-lg font-semibold text-gray-800 ml-2">
              Detail Order
            </h2>
          </div>
        </div>

        {/* Order Info */}
        <div className="px-6 py-3 border-b bg-gray-50 text-sm text-gray-700 flex justify-between">
          <div>
            <p>
              <span className="font-medium">No Order:</span>{" "}
              {orderInfo.order_number}
            </p>
            <p>
              <span className="font-medium">Customer:</span>{" "}
              {orderInfo.customer_name}
            </p>
          </div>
          <div className="text-right">
            <p>
              <span className="font-medium">Order Type:</span>{" "}
              {orderInfo.order_type === "dine_in" ? "Dine-in" : "Take Away"}
            </p>
            <p>
              <span className="font-medium">Date:</span>{" "}
              {new Date(orderInfo.created_at).toLocaleString("id-ID")}
            </p>
          </div>
        </div>

        {/* Order Items */}
        <div className="flex-1 overflow-y-auto px-6 py-3">
          {items.map((it, idx) => (
            <div
              key={idx}
              className="flex justify-between items-center py-2 border-b border-gray-100 text-sm"
            >
              <div>
                <p className="font-medium text-gray-800">{it.menu_name}</p>
                <p className="text-gray-500">
                  {it.qty} × Rp {it.price_each.toLocaleString("id-ID")}
                </p>
              </div>
              <p className="font-semibold text-gray-800">
                Rp {it.subtotal.toLocaleString("id-ID")}
              </p>
            </div>
          ))}
        </div>

        {/* Summary */}
        <div className="border-t border-gray-200 bg-gray-50 px-6 py-4 text-sm text-gray-700">
          <div className="flex justify-between mb-1">
            <span>Subtotal</span>
            <span>Rp {orderInfo.total.toLocaleString("id-ID")}</span>
          </div>
          <div className="flex justify-between mb-1">
            <span>Tax (10%)</span>
            <span>Rp {orderInfo.tax.toLocaleString("id-ID")}</span>
          </div>
          <div className="flex justify-between font-semibold text-gray-900 border-t mt-2 pt-2">
            <span>Total</span>
            <span>Rp {orderInfo.grand_total.toLocaleString("id-ID")}</span>
          </div>
        </div>
      </div>
    </div>
  );
}