// src/components/admin/OmzetChart.jsx
import React from "react";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from "recharts";

export default function OmzetChart({ data = [] }) {
  // 🔹 Default data jika backend masih kosong
  const defaultData = [
    { day: "Mon", Food: 0, Beverage: 0, Dessert: 0 },
    { day: "Tue", Food: 0, Beverage: 0, Dessert: 0 },
    { day: "Wed", Food: 0, Beverage: 0, Dessert: 0 },
    { day: "Thu", Food: 0, Beverage: 0, Dessert: 0 },
    { day: "Fri", Food: 0, Beverage: 0, Dessert: 0 },
    { day: "Sat", Food: 0, Beverage: 0, Dessert: 0 },
    { day: "Sun", Food: 0, Beverage: 0, Dessert: 0 },
  ];

  // 🔹 Gunakan data backend jika ada
  const chartData = Array.isArray(data) && data.length > 0 ? data : defaultData;

  return (
    <div className="w-full h-[400px]">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart
          data={chartData}
          margin={{ top: 10, right: 20, left: 0, bottom: 10 }}
          barGap={6}
        >
          <CartesianGrid
            strokeDasharray="3 3"
            stroke="#E5E7EB"
            vertical={false}
          />
          <XAxis
            dataKey="day"
            tick={{ fontSize: 12, fill: "#6B7280" }}
            axisLine={false}
            tickLine={false}
          />
          <YAxis
            tickFormatter={(v) => `${v / 1000}k`}
            tick={{ fontSize: 12, fill: "#6B7280" }}
            axisLine={false}
            tickLine={false}
          />
          <Tooltip
            cursor={{ fill: "#F3F4F6" }}
            contentStyle={{
              backgroundColor: "white",
              border: "1px solid #E5E7EB",
              borderRadius: "6px",
              fontSize: "13px",
            }}
          />
          <Legend
            wrapperStyle={{
              fontSize: "13px",
              paddingTop: "10px",
            }}
          />

          {/* 🔹 Warna disesuaikan seperti Figma */}
          <Bar
            dataKey="Food"
            name="Food"
            fill="#2563EB"
            radius={[4, 4, 0, 0]}
            maxBarSize={32}
          />
          <Bar
            dataKey="Beverage"
            name="Beverage"
            fill="#3B82F6"
            radius={[4, 4, 0, 0]}
            maxBarSize={32}
          />
          <Bar
            dataKey="Dessert"
            name="Dessert"
            fill="#93C5FD"
            radius={[4, 4, 0, 0]}
            maxBarSize={32}
          />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}