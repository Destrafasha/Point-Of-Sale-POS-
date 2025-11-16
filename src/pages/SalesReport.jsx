// src/pages/SalesReport.jsx
import React, { useMemo, useState, useEffect } from "react";
import TransactionDetailModal from "../components/modals/TransactionDetailModal";
import StatCard from "../components/admin/StatCard";
import axios from "axios";
import {
  Calendar,
  Search,
  Download,
  ClipboardList,
  X,
  ExternalLink,
  ShoppingBag,
  Coffee,
  Cake,
  DollarSign,
} from "lucide-react";

import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import id from "date-fns/locale/id";
import { registerLocale } from "react-datepicker";
registerLocale("id", id);

export default function SalesReport() {
  const [startDate, setStartDate] = useState("");
  const [finishDate, setFinishDate] = useState("");
  const [category, setCategory] = useState("");
  const [orderType, setOrderType] = useState("");
  const [exportOpen, setExportOpen] = useState(false);
  const [detailOrder, setDetailOrder] = useState(null);
  const [categoryModal, setCategoryModal] = useState(null);
  const [categoryRows, setCategoryRows] = useState([]);
  const [orders, setOrders] = useState([]);
  const [summary, setSummary] = useState({
    total_orders: 0,
    total_omzet: 0,
    all_menu_sales: 0,
    foods: 0,
    beverages: 0,
    desserts: 0,
  });

  const API_BASE = import.meta.env.VITE_API_BASE || "http://localhost:8000";
  const token = localStorage.getItem("token");

  /* ============================
     PAGINATION
     ============================ */
  const [currentPage, setCurrentPage] = useState(1);
  const [entriesPerPage, setEntriesPerPage] = useState(10);

  const totalPages = Math.max(1, Math.ceil(orders.length / entriesPerPage));

  const paginatedOrders = useMemo(() => {
    const start = (currentPage - 1) * entriesPerPage;
    return orders.slice(start, start + entriesPerPage);
  }, [orders, currentPage, entriesPerPage]);

  const handlePageChange = (page) => {
    if (page < 1) page = 1;
    if (page > totalPages) page = totalPages;
    setCurrentPage(page);
  };

  /* ============================
     FETCH REPORT DATA
     ============================ */
  useEffect(() => {
    fetchReports();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const fetchReports = async () => {
    try {
      const params = {};
      if (startDate) params.start = startDate;
      if (finishDate) params.finish = finishDate;
      if (category) params.category = category;
      if (orderType) params.type = orderType;

      const res = await axios.get(`${API_BASE}/api/reports/sales`, {
        headers: token ? { Authorization: `Bearer ${token}` } : {},
        params,
      });

      if (res.data?.order) setOrders(res.data.order);
      if (res.data?.summary) setSummary(res.data.summary);
    } catch (err) {
      console.error("❌ Gagal fetch report:", err);
    }
  };

  /* ============================
     CATEGORY BREAKDOWN
     ============================ */
  const fetchCategoryBreakdown = async (cat) => {
    try {
      const params = { category: cat };
      if (startDate) params.start = startDate;
      if (finishDate) params.finish = finishDate;
      if (orderType) params.type = orderType;

      const res = await axios.get(`${API_BASE}/api/reports/category`, {
        headers: token ? { Authorization: `Bearer ${token}` } : {},
        params,
      });

      if (res.data?.success) setCategoryRows(res.data.data);
      else setCategoryRows([]);

      setCategoryModal(cat);
    } catch (err) {
      console.error("❌ Gagal fetch breakdown:", err);
      setCategoryRows([]);
      setCategoryModal(cat);
    }
  };

  /* ============================
     ORDER DETAIL
     ============================ */
  const fetchOrderDetail = async (orderId) => {
    try {
      const res = await axios.get(`${API_BASE}/api/reports/order/${orderId}`, {
        headers: token ? { Authorization: `Bearer ${token}` } : {},
      });

      if (res.data?.success) setDetailOrder(res.data.data);
      else setDetailOrder(null);
    } catch (err) {
      console.error("❌ Gagal fetch detail:", err);
    }
  };

  /* ============================
     STATS SETUP (use admin icons)
     ============================ */
  const stats = useMemo(
    () => ([
      { title: "Total Order", value: summary.total_orders || 0, icon: ShoppingBag },
      { title: "Total Omzet", value: `Rp ${Number(summary.total_omzet || 0).toLocaleString("id-ID")}`, icon: DollarSign },
      { title: "All Menu Sales", value: summary.all_menu_sales || 0, icon: ClipboardList },
      { title: "Foods", value: summary.foods || 0, icon: ShoppingBag, onClick: () => fetchCategoryBreakdown("Foods") },
      { title: "Beverages", value: summary.beverages || 0, icon: Coffee, onClick: () => fetchCategoryBreakdown("Beverages") },
      { title: "Desserts", value: summary.desserts || 0, icon: Cake, onClick: () => fetchCategoryBreakdown("Dessert") },
    ]),
    [summary]
  );

  /* ============================
     HEADER DATE
     ============================ */
  const headerDate = useMemo(() => {
    const d = new Date();
    return `Today, ${d.toLocaleDateString("en-GB", {
      weekday: "long",
      day: "2-digit",
      month: "long",
      year: "numeric",
    })}`;
  }, []);

  /* ============================
     EXPORT
     ============================ */
  const handleExport = (type) => {
    if (type === "excel") {
      const csvContent =
        "data:text/csv;charset=utf-8," +
        ["No Order,Order Date,Order Type,Category,Customer Name"]
          .concat(
            orders.map(
              (t) =>
                `${t.order_no},${t.created_at},${t.order_type},${t.category},${t.customer_name}`
            )
          )
          .join("\n");

      const blob = new Blob([decodeURIComponent(encodeURI(csvContent))], {
        type: "text/csv;charset=utf-8;",
      });

      const link = document.createElement("a");
      link.href = URL.createObjectURL(blob);
      link.download = "sales_report.csv";
      link.click();
    } else {
      window.print();
    }
    setExportOpen(false);
  };

  return (
    <div className="p-8 text-[#0F172A]">
      {/* HEADER */}
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-[20px] font-semibold">Sales Report</h2>
        <p className="text-[12.5px] text-[#94A3B8]">{headerDate}</p>
      </div>

      {/* STATS (use StatCard from admin for consistent look) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-5 mb-6">
        {stats.map((s, i) => (
          <StatCard
            key={i}
            title={s.title}
            value={s.value}
            icon={s.icon}
            onClick={s.onClick}
          />
        ))}
      </div>

      {/* FILTER */}
      <div className="bg-white border border-[#E5E7EB] rounded-[14px] shadow-sm px-5 py-4 mb-6">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
          <div>
            <Label text="Start" />
            <InputDate value={startDate} onChange={setStartDate} />
          </div>

          <div>
            <Label text="Finish" />
            <InputDate value={finishDate} onChange={setFinishDate} />
          </div>

          <div>
            <Label text="Category" />
            <SelectInput options={["Foods", "Beverages", "Desserts"]} value={category} onChange={setCategory} />
          </div>

          <div>
            <Label text="Order Type" />
            <SelectInput options={["Dine-in", "Take-away"]} value={orderType} onChange={setOrderType} />
          </div>

          <div className="flex items-end justify-end gap-2">
            <button
              onClick={fetchReports}
              className="h-[44px] px-5 bg-[#2563EB] text-white rounded-[10px] flex items-center gap-2"
            >
              <Search size={16} /> Search
            </button>

            <div className="relative">
              <button
                onClick={() => setExportOpen(!exportOpen)}
                className="h-[44px] w-[44px] grid place-items-center border rounded-[10px]"
              >
                <Download size={18} />
              </button>

              {exportOpen && (
                <div className="absolute right-0 mt-2 bg-white border rounded-lg shadow-lg w-[140px] z-50">
                  <button className="px-4 py-2 text-sm hover:bg-gray-50" onClick={() => handleExport("excel")}>
                    Export Excel
                  </button>
                  <button className="px-4 py-2 text-sm hover:bg-gray-50" onClick={() => handleExport("pdf")}>
                    Export PDF
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* TABLE WRAPPER */}
      <div className="bg-white border border-[#E5E7EB] rounded-[14px] shadow-sm overflow-hidden">
        <div
         className="flex flex-col min-h-[400px]"
         style={{ height: "calc(100vh - 420px)" }}
         >
          {/* SCROLL AREA (table header sticky inside) */}
          <div className="custom-scrollbar overflow-y-auto">
            <table className="w-full text-sm text-[#1E293B]">
              <thead className="bg-[#F9FAFB] sticky top-0 z-20">
                <tr>
                  <th className="py-3 px-6 text-left">No Order</th>
                  <th className="py-3 px-6 text-left">Order Date</th>
                  <th className="py-3 px-6 text-left">Order Type</th>
                  <th className="py-3 px-6 text-left">Category</th>
                  <th className="py-3 px-6 text-left">Customer Name</th>
                  <th className="py-3 px-6 text-right">Detail</th>
                </tr>
              </thead>

              <tbody>
                {paginatedOrders.length > 0 ? (
                  paginatedOrders.map((o, i) => (
                    <tr key={i} className="hover:bg-[#FBFDFF] transition">
                      <td className="py-4 px-6 text-[#111827]">{o.order_no}</td>
                      <td className="py-4 px-6 text-[#6B7280]">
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
                      </td>
                      <td className="py-4 px-6 text-[#6B7280] capitalize">{o.order_type}</td>
                      <td className="py-4 px-6 text-[#6B7280]">{o.category}</td>
                      <td className="py-4 px-6 text-[#6B7280]">{o.customer_name}</td>
                      <td className="py-4 px-6 text-right">
                        <button
                          onClick={() => fetchOrderDetail(o.id)}
                          className="inline-flex items-center justify-center w-[36px] h-[36px] rounded-md border border-[#E5E7EB] hover:bg-[#F8FAFF]"
                          title="View detail"
                        >
                          <ExternalLink size={16} />
                        </button>
                      </td>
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

          {/* PAGINATION (figma style: < 1 2 3 ... > ) */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between px-6 py-4">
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

            <div className="flex items-center gap-2">
              <Pagination
                currentPage={currentPage}
                totalPages={totalPages}
                onChange={handlePageChange}
              />
            </div>
          </div>
        </div>
      </div>

      {/* CATEGORY MODAL */}
      {categoryModal && (
        <Modal onClose={() => setCategoryModal(null)}>
          <div className="w-[560px] bg-white rounded-[16px] border shadow-xl p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-[18px] font-semibold">{categoryModal}</h3>
              <button className="p-1 rounded hover:bg-gray-100" onClick={() => setCategoryModal(null)}>
                <X size={18} />
              </button>
            </div>

            <div className="rounded-[10px] border overflow-hidden">
              <table className="w-full text-[14px]">
                <thead className="bg-[#F9FAFB]">
                  <tr>
                    <Th>Menu Name</Th>
                    <Th>Total Sales</Th>
                  </tr>
                </thead>

                <tbody>
                  {categoryRows.length ? (
                    categoryRows.map((row, idx) => (
                      <tr key={idx} className="border-b">
                        <Td>{row.menu_name}</Td>
                        <Td>{row.total_sales}</Td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="2" className="py-4 text-center text-[#94A3B8]">
                        No data available
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </Modal>
      )}

      {/* DETAIL MODAL */}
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

/* ================================
   SMALL SHARED COMPONENTS
   (kehilangan StatCard lokal — gunakan admin/StatCard.jsx)
   ================================ */

function Label({ text }) {
  return <label className="block text-xs font-medium mb-1 text-[#6B7280]">{text}</label>;
}

/* Date input: use portalId so calendar isn't clipped by table area.
   calendarClassName 'figma-datepicker' will pick your index.css styling. */
function InputDate({ value, onChange }) {
  return (
    <div className="relative w-full">
      <DatePicker
        selected={value ? new Date(value) : null}
        onChange={(date) => {
          if (date) onChange(date.toISOString().split("T")[0]);
        }}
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

/* Table small helpers */
function Th({ children }) {
  return <th className="py-3 px-5 text-left font-semibold text-[#374151]">{children}</th>;
}
function Td({ children }) {
  return <td className="py-3 px-5 text-[#374151]">{children}</td>;
}

/* Simple modal wrapper used for category modal */
function Modal({ children, onClose }) {
  return (
    <div className="fixed inset-0 z-[99999] flex items-center justify-center">
      <div className="absolute inset-0 bg-black/40" onClick={onClose} />
      <div className="relative z-[100000]">{children}</div>
    </div>
  );
}

/* Pagination: show compact pages with ellipsis like Figma */
function Pagination({ currentPage, totalPages, onChange }) {
  const visiblePages = [];

  if (totalPages <= 7) {
    for (let i = 1; i <= totalPages; i++) visiblePages.push(i);
  } else {
    // always show first + last, current ±1, with ellipsis
    visiblePages.push(1);
    const left = Math.max(2, currentPage - 1);
    const right = Math.min(totalPages - 1, currentPage + 1);

    if (left > 2) visiblePages.push("left-ellipsis");
    for (let i = left; i <= right; i++) visiblePages.push(i);
    if (right < totalPages - 1) visiblePages.push("right-ellipsis");
    visiblePages.push(totalPages);
  }

  const btn = (content, idx, active = false, disabled = false) => (
    <button
      key={idx}
      onClick={() => !disabled && onChange(content)}
      className={`w-8 h-8 flex items-center justify-center text-sm border rounded-md ${
        active ? "bg-[#2563EB] text-white border-[#2563EB]" : "bg-white text-[#111827]"
      } ${disabled ? "opacity-40 cursor-not-allowed" : "hover:shadow-sm"}`}
      disabled={disabled}
      aria-current={active ? "page" : undefined}
    >
      {content}
    </button>
  );

  return (
    <div className="flex items-center gap-2">
      <button
        onClick={() => onChange(currentPage - 1)}
        disabled={currentPage === 1}
        className="w-8 h-8 flex items-center justify-center border rounded-md disabled:opacity-40"
        aria-label="Previous"
      >
        ‹
      </button>

      {visiblePages.map((p, idx) =>
        p === "left-ellipsis" || p === "right-ellipsis" ? (
          <span key={p + idx} className="px-2 text-sm text-[#6B7280]">…</span>
        ) : (
          btn(p, `p-${p}`, currentPage === p)
        )
      )}

      <button
        onClick={() => onChange(currentPage + 1)}
        disabled={currentPage === totalPages}
        className="w-8 h-8 flex items-center justify-center border rounded-md disabled:opacity-40"
        aria-label="Next"
      >
        ›
      </button>
    </div>
  );
}