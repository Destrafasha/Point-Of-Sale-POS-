import React, { useState, useEffect } from "react";
import axios from "axios";
import StatCard from "../../components/admin/StatCard";
import OmzetChart from "../../components/admin/OmzetChart";
import MenuModal from "../../components/admin/MenuModal";
import { ShoppingBag, Coffee, Cake, DollarSign, Calendar } from "lucide-react";
import DatePicker, { registerLocale } from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import id from "date-fns/locale/id";
registerLocale("id", id);

export default function Dashboard() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [startDate, setStartDate] = useState(null);
  const [finishDate, setFinishDate] = useState(null);
  const [modal, setModal] = useState(null);
  const [modalData, setModalData] = useState([]);
  const [summary, setSummary] = useState({
    totalOrders: 0,
    totalOmzet: 0,
    foods: 0,
    beverages: 0,
    desserts: 0,
  });
  const [chartData, setChartData] = useState([]);

  const API_BASE = import.meta.env.VITE_API_BASE || "http://localhost:8000";
  const token = localStorage.getItem("token");

  const fetchDashboardData = async () => {
    try {
      const resSummary = await axios.get(`${API_BASE}/api/reports/summary`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      if (resSummary.data?.summary) setSummary(resSummary.data.summary);

      const params = new URLSearchParams();
      if (startDate)
        params.append("start", startDate.toISOString().split("T")[0]);
      if (finishDate)
        params.append("finish", finishDate.toISOString().split("T")[0]);
      if (selectedCategory !== "All")
        params.append("category", selectedCategory);

      const resChart = await axios.get(
        `${API_BASE}/api/reports/sales?${params.toString()}`,
        { headers: { Authorization: `Bearer ${token}` } }
      );

      if (resChart.data?.data) setChartData(resChart.data.data);
    } catch (err) {
      console.error("❌ Gagal mengambil data dashboard:", err.message);
    }
  };

  useEffect(() => {
    fetchDashboardData();
  }, [startDate, finishDate, selectedCategory]);

  const handleOpenModal = async (category) => {
    try {
      const res = await axios.get(
        `${API_BASE}/api/reports/category?category=${category}`,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setModal(category);
      setModalData(res.data.data);
    } catch (err) {
      console.error("❌ Gagal ambil data modal:", err.message);
    }
  };

  const stats = [
    { title: "Total Orders", value: summary.totalOrders || 0, icon: ShoppingBag },
    {
      title: "Total Omzet",
      value: `Rp ${Number(summary.totalOmzet || 0).toLocaleString("id-ID")}`,
      icon: DollarSign,
    },
    {
      title: "Foods",
      value: summary.foods || 0,
      icon: ShoppingBag,
      onClick: () => handleOpenModal("Foods"),
    },
    {
      title: "Beverages",
      value: summary.beverages || 0,
      icon: Coffee,
      onClick: () => handleOpenModal("Beverages"),
    },
    {
      title: "Desserts",
      value: summary.desserts || 0,
      icon: Cake,
      onClick: () => handleOpenModal("Desserts"),
    },
  ];

  return (
    <div className="bg-[#F9FAFB] min-h-screen px-8 py-6">
      {/* ===== Header ===== */}
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-[22px] font-semibold text-[#111827]">Dashboard</h1>
        <p className="text-[#6B7280] text-sm font-medium">
          Today,{" "}
          {new Date().toLocaleDateString("id-ID", {
            weekday: "long",
            day: "numeric",
            month: "long",
            year: "numeric",
          })}
        </p>
      </div>

      {/* ===== Stat Cards ===== */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-5 gap-[20px] mb-10">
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

      {/* ===== Chart Section ===== */}
      <div className="bg-white rounded-[12px] border border-[#E5E7EB] shadow-[0_2px_8px_rgba(16,24,40,0.08)] p-6">
        <div className="flex justify-between items-center mb-6 flex-wrap gap-3">
          <h2 className="text-[18px] font-semibold text-[#111827]">
            Total Omzet
          </h2>
          <div className="flex flex-wrap items-center gap-3">
            <FilterDate value={startDate} onChange={setStartDate} placeholder="Start Date" />
            <FilterDate value={finishDate} onChange={setFinishDate} placeholder="Finish Date" />
            <FilterSelect
              value={selectedCategory}
              onChange={setSelectedCategory}
              placeholder="Select Category"
              options={["All", "Foods", "Beverages", "Desserts"]}
            />
          </div>
        </div>
        <OmzetChart data={chartData} />
      </div>

      {modal && (
        <MenuModal
          title={modal}
          data={modalData}
          onClose={() => setModal(null)}
        />
      )}
    </div>
  );
}

/* === Custom DatePicker versi Figma (Month & Year Grid aktif) === */
function FilterDate({ value, onChange, placeholder }) {
  const [mode, setMode] = useState("day");

  return (
    <div className="relative w-[200px]">
      <DatePicker
        selected={value}
        onChange={(date) => {
          onChange(date);
          setMode("day");
        }}
        dateFormat="dd/MM/yyyy"
        placeholderText={placeholder}
        locale="id"
        calendarClassName="figma-datepicker"
        showPopperArrow={false}
        renderCustomHeader={({ date, decreaseMonth, increaseMonth, decreaseYear, increaseYear }) => (
          <div className="flex justify-between items-center px-4 py-2 bg-[#2563EB] text-white text-sm font-medium rounded-t-lg">
            <button
              onClick={mode === "year" ? decreaseYear : decreaseMonth}
              className="hover:opacity-80"
            >
              ‹
            </button>
            <div className="flex items-center gap-2 cursor-pointer select-none">
              {mode === "day" && (
                <>
                  <span onClick={() => setMode("month")}>
                    {date.toLocaleString("default", { month: "long" })}
                  </span>
                  <span onClick={() => setMode("year")}>{date.getFullYear()}</span>
                </>
              )}
              {mode === "month" && <span>{date.getFullYear()}</span>}
              {mode === "year" && (
                <span>{`${Math.floor(date.getFullYear() / 10) * 10} - ${
                  Math.floor(date.getFullYear() / 10) * 10 + 9
                }`}</span>
              )}
            </div>
            <button
              onClick={mode === "year" ? increaseYear : increaseMonth}
              className="hover:opacity-80"
            >
              ›
            </button>
          </div>
        )}
        {...(mode === "month"
          ? { showMonthYearPicker: true }
          : mode === "year"
          ? { showYearPicker: true }
          : {})}
        className="w-full h-[44px] px-4 pr-10 text-[13.5px]
          text-[#111827] bg-[#F9FAFB] border border-[#E5E7EB] rounded-[10px]
          placeholder:text-[#9CA3AF] outline-none transition
          focus:ring-2 focus:ring-[#E5EDFF] focus:border-[#2563EB]"
      />
      <Calendar
        size={16}
        className="absolute right-3 top-1/2 -translate-y-1/2 text-[#9CA3AF] pointer-events-none"
      />
    </div>
  );
}

/* === Custom Select === */
function FilterSelect({ value, onChange, placeholder, options }) {
  return (
    <div className="relative w-[200px]">
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full h-[44px] pl-4 pr-9 rounded-[10px]
          border border-[#E5E7EB] bg-[#F9FAFB] text-[13.5px] text-[#111827]
          outline-none transition appearance-none
          focus:ring-2 focus:ring-[#E5EDFF] focus:border-[#2563EB]"
      >
        <option value="" hidden>{placeholder}</option>
        {options.map((opt) => (
          <option key={opt} value={opt}>
            {opt}
          </option>
        ))}
      </select>
      <svg
        xmlns="http://www.w3.org/2000/svg"
        fill="none"
        viewBox="0 0 24 24"
        strokeWidth="2"
        stroke="#9CA3AF"
        className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 pointer-events-none"
      >
        <path strokeLinecap="round" strokeLinejoin="round" d="M6 9l6 6 6-6" />
      </svg>
    </div>
  );
}