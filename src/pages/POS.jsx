import React, { useState, useEffect } from "react";
import { useOutletContext } from "react-router-dom";
import Cart from "../components/Cart";
import MenuItemCard from "../components/MenuItemCard";
import MenuDetailModal from "../components/MenuDetailModal";
import AddNoteModal from "../components/AddNoteModal";
import AddToCartModal from "../components/AddToCartModal";
import axios from "axios";

export default function POS() {
  const { addArchive } = useOutletContext();

  const [activeTab, setActiveTab] = useState("Dine In");
  const [activeCategory, setActiveCategory] = useState("All");
  const [cart, setCart] = useState([]);
  
  const [menus, setMenus] = useState([]);

  const [detailOpen, setDetailOpen] = useState(false);
  const [detailItem, setDetailItem] = useState(null);
  const [addOpen, setAddOpen] = useState(false);
  const [addItem, setAddItem] = useState(null);
  const [noteOpen, setNoteOpen] = useState(false);
  const [noteItem, setNoteItem] = useState(null);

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
  
  const filteredMenu =
    activeCategory === "All"
      ? menus
      : menus.filter((item) => item.category === activeCategory);

  const handleOpenDetail = (item) => {
    setDetailItem(item);
    setDetailOpen(true);
  };

  const handleOpenAddPopup = (item) => {
    setAddItem(item);
    setAddOpen(true);
  };

  const handleAddToCart = (item, qty = 1, note = "") => {
    setCart((prev) => {
      const existing = prev.find((p) => p.id === item.id);
      if (existing) {
        return prev.map((p) =>
          p.id === item.id ? { ...p, qty: p.qty + qty, note } : p
        );
      }
      return [...prev, { ...item, qty, note }];
    });
    setAddOpen(false);
  };

  const handleRemove = (menu) => {
    setCart((prev) => prev.filter((item) => item.id !== menu.id));
  };

  const handleIncrease = (menu) => {
    setCart((prev) =>
      prev.map((item) =>
        item.id === menu.id ? { ...item, qty: item.qty + 1 } : item
      )
    );
  };

  const handleDecrease = (menu) => {
    setCart((prev) =>
      prev.map((item) =>
        item.id === menu.id
          ? { ...item, qty: item.qty > 1 ? item.qty - 1 : 1 }
          : item
      )
    );
  };

  const handleOpenNote = (item) => {
    setNoteItem(item);
    setNoteOpen(true);
  };

  const handleSaveNote = (noteText) => {
    setCart((prev) =>
      prev.map((i) => (i.id === noteItem.id ? { ...i, note: noteText } : i))
    );
  };

  const handlePay = () => {
    if (cart.length === 0) return alert("Cart masih kosong!");

    const subtotal = cart.reduce((acc, item) => acc + item.price * item.qty, 0);
    const tax = Math.round(subtotal * 0.1);
    const total = subtotal + tax;

    const orderData = {
      id: Date.now(),
      orderNo: `ORD-${Date.now()}`,
      date: new Date().toLocaleString(),
      total,
      items: cart,
    };

    addArchive(orderData);
    setCart([]);
  };

  return (
    <div className="flex bg-[#F9FAFB] min-h-[calc(100vh-64px)] px-6 pt-6 pb-8 gap-6">
      {/* LEFT SIDE */}
      <div className="flex-1 bg-white rounded-xl shadow-sm border border-[#E5E7EB] p-6">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-[20px] font-semibold text-[#111827]">
            List Menu
          </h1>
          <p className="text-sm text-[#6B7280] font-medium">
            Total {filteredMenu.length} Menu
          </p>
        </div>

        {/* Category Buttons */}
        <div className="flex items-center gap-[10px] mb-8">
          {["All", "Foods", "Beverages", "Desserts"].map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`w-[210px] h-[64px] rounded-[10px] text-[16px] font-medium transition-all border ${
                activeCategory === cat
                  ? "bg-[#2563EB] text-white border-[#2563EB] shadow-sm"
                  : "bg-white text-[#6B7280] border-[#E5E7EB] hover:bg-[#F3F4F6]"
              }`}
            >
              {cat === "All" ? "All Menu" : cat}
            </button>
          ))}
        </div>

        {/* Grid Menu */}
        {filteredMenu.length > 0 ? (
          <div className="grid grid-cols-[repeat(auto-fill,210px)] gap-x-[18px] gap-y-[24px]">
            {filteredMenu.map((item) => (
              <MenuItemCard
                key={item.id}
                item={item}
                onAddToCart={handleOpenAddPopup}
                onOpenDetail={handleOpenDetail}
              />
            ))}
          </div>
        ) : (
          <div className="flex items-center justify-center h-[300px] text-gray-400">
            No menu found.
          </div>
        )}
      </div>

      {/* RIGHT SIDE */}
      <div
        className="bg-white rounded-xl border border-[#E5E7EB] shadow-sm flex flex-col transition-all duration-300"
        style={{
          width: "420px",
          height: "calc(100vh - 120px)",
          alignSelf: "flex-start",
        }}
      >
        <Cart
          cartItems={cart}
          activeTab={activeTab}
          setActiveTab={setActiveTab}
          onPay={handlePay}
          onRemove={handleRemove}
          onIncrease={handleIncrease}
          onDecrease={handleDecrease}
          onEdit={handleOpenNote}
        />
      </div>

      {/* === Modals === */}
      <MenuDetailModal
        open={detailOpen}
        onClose={() => setDetailOpen(false)}
        item={detailItem}
      />

      <AddToCartModal
        open={addOpen}
        onClose={() => setAddOpen(false)}
        item={addItem}
        onAdd={handleAddToCart}
      />

      <AddNoteModal
        open={noteOpen}
        onClose={() => setNoteOpen(false)}
        item={noteItem}
        onSave={handleSaveNote}
      />
    </div>
  );
}