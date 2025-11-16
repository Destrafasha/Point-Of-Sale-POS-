// pos_frontend/src/pages/Cashier.jsx
import React, { useState, useMemo, useEffect } from "react";
import axios from "axios";
import Cart from "../components/Cart";

export default function Cashier() {
  const [menus, setMenus] = useState([]);
  const [cart, setCart] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [loading, setLoading] = useState(true);

  const categories = useMemo(() => ["All", "Food", "Beverage", "Dessert"], []);

  // 🧠 Fetch menu data from backend (Express + Neon)
  useEffect(() => {
    const fetchMenus = async () => {
      try {
        const res = await axios.get("http://localhost:8000/api/menus");
        setMenus(res.data || []);
      } catch (err) {
        console.error("❌ Failed to fetch menus:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchMenus();
  }, []);

  // 🧮 Filter menu by category
  const filteredMenus =
    selectedCategory === "All"
      ? menus
      : menus.filter((m) => m.category === selectedCategory);

  const handleSelectMenu = (item) => {
    setCart((prev) => [...prev, item]);
  };

  const handlePay = () => {
    alert("✅ Transaction Successful!");
    setCart([]);
  };

  return (
    <div className="flex bg-[#F9FAFB] min-h-[calc(100vh-64px)] px-6 pt-6 pb-8 gap-6">
      {/* ===== LEFT SIDE ===== */}
      <div className="flex-1 bg-white rounded-xl shadow-sm border border-[#E5E7EB] p-6">
        {/* ===== HEADER ===== */}
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-[20px] font-semibold text-[#111827]">List Menu</h1>
          <p className="text-sm text-[#6B7280] font-medium">
            Total {filteredMenus.length} Menu
          </p>
        </div>

        {/* ===== CATEGORY BUTTONS ===== */}
        <div className="flex items-center gap-[10px] mb-8">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`w-[210px] h-[64px] rounded-[10px] text-[16px] font-medium transition-all border ${
                selectedCategory === cat
                  ? "bg-[#2563EB] text-white border-[#2563EB] shadow-sm"
                  : "bg-white text-[#6B7280] border-[#E5E7EB] hover:bg-[#F3F4F6]"
              }`}
            >
              {cat === "All" ? "All Menu" : `${cat}s`}
            </button>
          ))}
        </div>

        {/* ===== MENU GRID ===== */}
        {loading ? (
          <div className="flex items-center justify-center h-[300px] text-gray-400">
            Loading menu...
          </div>
        ) : filteredMenus.length > 0 ? (
          <div className="grid grid-cols-[repeat(auto-fill,210px)] gap-x-[18px] gap-y-[24px]">
            {filteredMenus.map((menu) => (
              <div
                key={menu.id}
                className="bg-white border border-[#E5E7EB] rounded-[12px] shadow-sm hover:shadow-md transition cursor-pointer"
              >
                <img
                  src={menu.image_url}
                  alt={menu.name}
                  className="w-full h-[150px] object-cover rounded-t-[12px]"
                />
                <div className="p-4">
                  <h3 className="text-[15px] font-semibold text-[#111827] mb-1">
                    {menu.name}
                  </h3>
                  <p className="text-[13px] text-[#6B7280] mb-2 line-clamp-2">
                    {menu.desc || ""}
                  </p>
                  <div className="flex items-center justify-between">
                    <p className="text-[14px] text-[#2563EB] font-semibold">
                      Rp {menu.price.toLocaleString("id-ID")}
                    </p>
                    <button
                      onClick={() => handleSelectMenu(menu)}
                      className="px-3 py-1.5 bg-[#2563EB] hover:bg-[#1E40AF] text-white text-[13px] rounded-lg transition-all"
                    >
                      + Add
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="flex items-center justify-center h-[300px] text-gray-400">
            No menu found.
          </div>
        )}
      </div>

      {/* ===== RIGHT SIDE (Cart Panel) ===== */}
      <div
        className="bg-white rounded-xl border border-[#E5E7EB] shadow-sm flex flex-col transition-all duration-300"
        style={{
          width: "420px",
          height: "calc(100vh - 120px)",
          alignSelf: "flex-start",
        }}
      >
        <Cart cartItems={cart} onPay={handlePay} />
      </div>
    </div>
  );
}