// src/pages/admin/Reports.jsx
import React, { useEffect, useMemo, useState } from "react";
import TransactionDetailModal from "../../components/modals/TransactionDetailModal";
import axios from "axios";
import {
  Calendar,
  Download,
  Search,
  ExternalLink,
} from "lucide-react";

import DatePicker, { registerLocale } from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import id from "date-fns/locale/id";
registerLocale("id", id);

export default function Reports() {
  const [startDate, setStartDate] = useState(null);
  const [finishDate, setFinishDate] = useState(null);
  const [category, setCategory] = useState("");
  const [orderType, setOrderType] = useState("");
  const [detailOrder, setDetailOrder] = useState(null);
  const [showExport, setShowExport] = useState(false);
  const [orders, setOrders] = useState([]);

  const [currentPage, setCurrentPage] = useState(1);
  const [entriesPerPage, setEntriesPerPage] = useState(10);

  const API_BASE = import.meta.env.VITE_API_BASE || "http://localhost:8000";
  const token = localStorage.getItem("token");

  /* ===========================
    FETCH REPORTS
  =============================*/
  useEffect(() => {
    fetchReports();
  }, []);

  const fetchReports = async () => {
    try {
      const params = {};
      if (startDate) params.start = startDate.toISOString().split("T")[0];
      if (finishDate) params.finish = finishDate.toISOString().split("T")[0];
      if (category) params.category = category;
      if (orderType) params.type = orderType;

      const res = await axios.get(`${API_BASE}/api/reports/sales`, {
        headers: token ? { Authorization: `Bearer ${token}` } : {},
        params,
      });

      if (res.data?.order) {
        setOrders(res.data.order);
        setCurrentPage(1);
      }
    } catch (err) {
      console.error("❌ Error fetching reports:", err);
    }
  };

  const fetchOrderDetail = async (orderId) => {
    try {
      const res = await axios.get(`${API_BASE}/api/reports/order/${orderId}`, {
        headers: token ? { Authorization: `Bearer ${token}` } : {},
      });

      if (res.data?.success) setDetailOrder(res.data.data);
    } catch (err) {
      console.error("❌ Error:", err);
    }
  };

  /* ===========================
      DATE HEADER
  =============================*/
  const headerDate = useMemo(() => {
    const d = new Date();
    return `Today, ${d.toLocaleDateString("en-GB", {
      weekday: "long",
      day: "2-digit",
      month: "long",
      year: "numeric",
    })}`;
  }, []);

  /* ===========================
      EXPORT
  =============================*/
  const handleExport = (type) => {
    if (type === "excel") {
      const csv =
        "No Order,Order Date,Order Type,Category,Customer Name\n" +
        orders
          .map(
            (t) =>
              `${t.order_no},${t.created_at},${t.order_type},${t.category},${t.customer_name}`
          )
          .join("\n");

      const blob = new Blob([csv], { type: "text/csv;charset=utf-8" });
      const link = document.createElement("a");
      link.href = URL.createObjectURL(blob);
      link.download = "sales_report.csv";
      link.click();
    } else {
      window.print();
    }
    setShowExport(false);
  };

  /* ===========================
      PAGINATION
  =============================*/
  const totalPages = Math.max(
    1,
    Math.ceil(orders.length / entriesPerPage)
  );

  const paginatedOrders = useMemo(() => {
    const start = (currentPage - 1) * entriesPerPage;
    return orders.slice(start, start + entriesPerPage);
  }, [orders, currentPage, entriesPerPage]);

  const handlePageChange = (page) => {
    if (page < 1) page = 1;
    if (page > totalPages) page = totalPages;
    setCurrentPage(page);
  };

  return (
    <div className="p-8 text-[#0F172A]">

      {/* HEADER */}
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-[20px] font-semibold">Sales Report</h1>
        <p className="text-[12.5px] text-[#94A3B8]">{headerDate}</p>
      </div>

      {/* FILTER BAR */}
      <div className="bg-white border border-[#E5E7EB] rounded-[14px] shadow-sm px-5 py-4 mb-6">

        <div className="grid grid-cols-1 md:grid-cols-5 gap-4">

          {/* Start */}
          <div>
            <Label text="Start" />
            <InputDate
              value={startDate}
              onChange={setStartDate}
            />
          </div>

          {/* Finish */}
          <div>
            <Label text="Finish" />
            <InputDate
              value={finishDate}
              onChange={setFinishDate}
            />
          </div>

          {/* Category */}
          <div>
            <Label text="Category" />
            <SelectInput
              options={["Foods", "Beverages", "Desserts"]}
              value={category}
              onChange={setCategory}
            />
          </div>

          {/* Order Type */}
          <div>
            <Label text="Order Type" />
            <SelectInput
              options={["Dine-in", "Take-away"]}
              value={orderType}
              onChange={setOrderType}
            />
          </div>

          {/* Actions */}
          <div className="flex items-end justify-end gap-2">
            <button
              onClick={fetchReports}
              className="h-[44px] px-5 bg-[#2563EB] text-white rounded-[10px] flex items-center gap-2"
            >
              <Search size={16} /> Search
            </button>

            <div className="relative">
              <button
                onClick={() => setShowExport(!showExport)}
                className="h-[44px] w-[44px] grid place-items-center border rounded-[10px]"
              >
                <Download size={18} />
              </button>

              {showExport && (
                <div className="absolute right-0 mt-2 bg-white border rounded-lg shadow-lg w-[140px] z-50">
                  <button
                    onClick={() => handleExport("excel")}
                    className="px-4 py-2 text-sm hover:bg-gray-50"
                  >
                    Export Excel
                  </button>
                  <button
                    onClick={() => handleExport("pdf")}
                    className="px-4 py-2 text-sm hover:bg-gray-50"
                  >
                    Export PDF
                  </button>
                </div>
              )}
            </div>
          </div>

        </div>

      </div>

      {/* TABLE CARD */}
      <div className="bg-white border border-[#E5E7EB] rounded-[14px] shadow-sm overflow-hidden">
        <div className="flex flex-col" style={{ height: "calc(100vh - 420px)" }}>

          {/* Table Scroll Area */}
          <div className="custom-scrollbar overflow-y-auto">

            <table className="w-full text-sm text-[#1E293B]">
              <thead className="bg-[#F9FAFB] sticky top-0 z-20">
                <tr>
                  <Th>No Order</Th>
                  <Th>Order Date</Th>
                  <Th>Order Type</Th>
                  <Th>Category</Th>
                  <Th>Customer Name</Th>
                  <Th className="text-right">Detail</Th>
                </tr>
              </thead>

              <tbody>
                {paginatedOrders.length > 0 ? (
                  paginatedOrders.map((o, i) => (
                    <tr key={i} className="hover:bg-[#FBFDFF] transition">
                      <Td>{o.order_no}</Td>

                      <Td>
                        {o.created_at
                          ? new Date(o.created_at).toLocaleString("id-ID", {
                              weekday: "long",
                              day: "2-digit",
                              month: "long",
                              year: "numeric",
                              hour: "2-digit",
                              minute: "2-digit",
                            })
                          : "-"}
                      </Td>

                      <Td className="capitalize">{o.order_type}</Td>
                      <Td>{o.category}</Td>
                      <Td>{o.customer_name}</Td>

                      <Td className="text-right">
                        <button
                          onClick={() => fetchOrderDetail(o.id)}
                          className="inline-flex items-center justify-center w-[36px] h-[36px] rounded-md border border-[#E5E7EB] hover:bg-[#F8FAFF]"
                        >
                          <ExternalLink size={16} />
                        </button>
                      </Td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="6" className="py-8 text-center text-[#94A3B8]">
                      No data available
                    </td>
                  </tr>
                )}
              </tbody>

            </table>

          </div>

          {/* PAGINATION */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between px-6 py-4 border-t border-[#E5E7EB] sticky bottom-0 bg-white z-30">

            {/* Show Entries */}
            <div className="flex items-center gap-2 text-sm text-[#6B7280] mb-3 sm:mb-0">
              <span>Show:</span>

              <select
                value={entriesPerPage}
                onChange={(e) => {
                  setEntriesPerPage(Number(e.target.value));
                  setCurrentPage(1);
                }}
                className="border rounded-md px-2 py-1 bg-white"
              >
                <option value="8">8</option>
                <option value="10">10</option>
                <option value="25">25</option>
                <option value="50">50</option>
              </select>

              <span>Entries</span>
            </div>

            {/* Pagination */}
            <Pagination
              currentPage={currentPage}
              totalPages={totalPages}
              onChange={handlePageChange}
            />
          </div>

        </div>
      </div>

      {/* Detail Modal */}
      {detailOrder && (
        <TransactionDetailModal
          isOpen={!!detailOrder}
          onClose={() => setDetailOrder(null)}
          orderData={{
            orderNumber: detailOrder.order_no,
            orderDate: new Date(detailOrder.created_at).toLocaleString("id-ID"),
            customerName: detailOrder.customer_name,
            orderType: detailOrder.order_type,
            tableNumber: detailOrder.table_no,
            items: detailOrder.items,
            subtotal: detailOrder.sub_total,
            tax: detailOrder.tax,
            total: detailOrder.total,
            received: detailOrder.amount_paid,
            change: detailOrder.change,
          }}
        />
      )}

    </div>
  );
}

/* =========================================================
    COMPONENTS
========================================================= */

function Label({ text }) {
  return <label className="block text-xs font-medium mb-1 text-[#6B7280]">{text}</label>;
}

function InputDate({ value, onChange }) {
  return (
    <div className="relative w-full">
      <DatePicker
        selected={value}
        onChange={(d) => onChange(d)}
        dateFormat="dd/MM/yyyy"
        placeholderText="Select date"
        locale="id"
        calendarClassName="figma-datepicker"
        portalId="root"
        popperProps={{ strategy: "fixed" }}
        popperClassName="z-[9999]"
        showPopperArrow={false}
        className="w-full h-[44px] px-4 pr-10 bg-[#F9FAFB] border border-[#E5E7EB] rounded-[10px]"
      />
      <Calendar size={16} className="absolute right-3 top-1/2 -translate-y-1/2 text-[#9CA3AF]" />
    </div>
  );
}

function SelectInput({ options, value, onChange }) {
  return (
    <div className="h-[44px] px-3 border border-[#E5E7EB] rounded-[10px] bg-white">
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full h-full bg-transparent outline-none"
      >
        <option value="">Select</option>
        {options.map((opt) => (
          <option key={opt} value={opt}>
            {opt}
          </option>
        ))}
      </select>
    </div>
  );
}

function Th({ children }) {
  return (
    <th className="py-3 px-6 text-left font-semibold text-[#374151]">
      {children}
    </th>
  );
}

function Td({ children, className = "" }) {
  return (
    <td className={`py-4 px-6 text-[#374151] ${className}`}>
      {children}
    </td>
  );
}

/* ========================
    Pagination (Figma)
======================== */
function Pagination({ currentPage, totalPages, onChange }) {
  const pages = [];

  if (totalPages <= 7) {
    for (let i = 1; i <= totalPages; i++) pages.push(i);
  } else {
    pages.push(1);

    const left = Math.max(2, currentPage - 1);
    const right = Math.min(totalPages - 1, currentPage + 1);

    if (left > 2) pages.push("...");
    for (let i = left; i <= right; i++) pages.push(i);
    if (right < totalPages - 1) pages.push("...");
    
    pages.push(totalPages);
  }

  return (
    <div className="flex items-center gap-2">

      {/* Prev */}
      <button
        onClick={() => onChange(currentPage - 1)}
        disabled={currentPage === 1}
        className="w-8 h-8 flex items-center justify-center border rounded-md disabled:opacity-40"
      >
        ‹
      </button>

      {/* Page numbers */}
      {pages.map((p, idx) =>
        p === "..." ? (
          <span key={idx} className="px-2 text-[#6B7280]">…</span>
        ) : (
          <button
            key={p}
            onClick={() => onChange(p)}
            className={`w-8 h-8 flex items-center justify-center rounded-md border text-sm ${
              p === currentPage
                ? "bg-[#2563EB] text-white border-[#2563EB]"
                : "bg-white border-[#D1D5DB] hover:bg-gray-100"
            }`}
          >
            {p}
          </button>
        )
      )}

      {/* Next */}
      <button
        onClick={() => onChange(currentPage + 1)}
        disabled={currentPage === totalPages}
        className="w-8 h-8 flex items-center justify-center border rounded-md disabled:opacity-40"
      >
        ›
      </button>

    </div>
  );
}