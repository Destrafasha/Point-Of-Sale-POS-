import React, { useMemo, useState, useEffect } from "react";
import { Plus, X } from "lucide-react";
import MenuCard from "../../components/admin/MenuCard";
import MenuForm from "../../components/admin/MenuForm";
import MenuDetail from "../../components/admin/MenuDetail";
import DeleteModal from "../../components/admin/DeleteModal";
import Toast from "../../components/admin/Toast";
import axios from "axios";

export default function Catalog() {
  const [menus, setMenus] = useState([]);

  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedMenu, setSelectedMenu] = useState(null);
  const [mode, setMode] = useState("idle");
  const [showDelete, setShowDelete] = useState(false);
  const [toast, setToast] = useState(null);

  const fetchMenus = async () => {
      try {
        const res = await axios.get("http://localhost:8000/api/menus");
        setMenus(res.data || []);
      } catch (err) {
        console.error("❌ Failed to fetch menus:", err);
      } finally {
      }
    };

  useEffect(() => {
    fetchMenus();
  }, []);

  const categories = useMemo(() => ["All", "Foods", "Beverages", "Desserts"], []);

  const filteredMenus =
    selectedCategory === "All"
      ? menus
      : menus.filter((m) => m.category === selectedCategory);

  const showSuccess = (message) => {
    setToast({ type: "success", message });
    setTimeout(() => setToast(null), 2500);
  };

  const handleAddMenu = async (newMenu) => {
    try {
      const token = localStorage.getItem("token");
      const res = await axios.post("http://localhost:8000/api/menus", newMenu, {
        headers: token ? { Authorization: `Bearer ${token}` } : {},
      });
      
      console.log("✅ Menu berhasil dibuat:", res.data);
      showSuccess("New menu successfully added!");
    } catch (err) {
      console.error("❌ Gagal membuat order:", err);
    } finally {
      fetchMenus();
      setMode("idle");
      setSelectedMenu(null);
    }
    
  };

  const handleUpdateMenu = async (updatedMenu) => {
    try {
      const token = localStorage.getItem("token");
      const res = await axios.put("http://localhost:8000/api/menus/" + updatedMenu.id, updatedMenu, {
        headers: token ? { Authorization: `Bearer ${token}` } : {},
      });
      
      console.log("✅ Menu berhasil diubah:", res.data);
      showSuccess("Menu successfully updated!");
    } catch (err) {
      console.error("❌ Gagal membuat order:", err);
    } finally {
      fetchMenus();
      setMode("idle");
      setSelectedMenu(null);
    }
  };

  const handleDelete = async (id) => {
    try {
      const token = localStorage.getItem("token");
      const res = await axios.delete("http://localhost:8000/api/menus/" + id, {
        headers: token ? { Authorization: `Bearer ${token}` } : {},
      });
      
      console.log("✅ Menu berhasil dihapus:", res.data);
      showSuccess("Menu successfully deleted!");
    } catch (err) {
      console.error("❌ Gagal membuat order:", err);
    } finally {
      fetchMenus();
      setMode("idle");
      setSelectedMenu(null);
      setShowDelete(false);
    }
  };

  return (
    <div className="flex bg-[#F9FAFB] min-h-[calc(100vh-64px)] px-6 pt-6 pb-8 gap-6">
      {/* LEFT SIDE */}
      <div className="flex-1 bg-white rounded-xl shadow-sm border border-[#E5E7EB] p-6 flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-[20px] font-semibold text-[#111827]">
            List Menu
          </h1>
          <p className="text-sm text-[#6B7280] font-medium">
            Total {filteredMenus.length} Menu
          </p>
        </div>

        {/* Category Buttons */}
        <div className="flex items-center gap-[12px] mb-8">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`flex items-center justify-center w-[210px] h-[64px] rounded-[10px] text-[16px] font-medium border transition-all duration-200 ${
                selectedCategory === cat
                  ? "bg-[#2563EB] text-white border-[#2563EB] shadow-[0_2px_6px_rgba(37,99,235,0.25)]"
                  : "bg-white text-[#6B7280] border-[#E5E7EB] hover:bg-[#F3F4F6]"
              }`}
            >
              {cat === "All" ? "All Menu" : `${cat}`}
            </button>
          ))}
        </div>

        {/* Grid Menu */}
        {filteredMenus.length > 0 ? (
          <div
            className="grid grid-cols-[repeat(auto-fill,minmax(220px,1fr))] gap-x-[20px] gap-y-[26px] overflow-y-auto custom-scrollbar pr-3 pb-2"
            style={{ maxHeight: "calc(100vh - 330px)" }}
          >
            {filteredMenus.map((menu) => (
              <MenuCard
                key={menu.id}
                menu={menu}
                onClick={() => {
                  setSelectedMenu(menu);
                  setMode("view");
                }}
              />
            ))}
          </div>
        ) : (
          <div className="flex items-center justify-center h-[300px] text-gray-400">
            No menu found.
          </div>
        )}
      </div>

      {/* RIGHT PANEL */}
      <div
        className="bg-white rounded-xl border border-[#E5E7EB] shadow-sm flex flex-col transition-all duration-300"
        style={{
          width: "420px",
          height: "calc(100vh - 120px)",
          alignSelf: "flex-start",
        }}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 pt-6 pb-4 border-b border-[#E5E7EB]">
          <h2 className="text-[18px] font-semibold text-[#111827]">
            {mode === "add"
              ? "Add Menu"
              : mode === "edit"
              ? "Edit Menu"
              : mode === "view"
              ? "Detail Menu"
              : "Add Menu"}
          </h2>
          {mode === "add" || mode === "idle" ? (
            <button
              onClick={() => {
                setMode("add");
                setSelectedMenu(null);
              }}
              className="bg-[#2563EB] text-white rounded-lg p-2 hover:bg-[#1E40AF] transition-all"
            >
              <Plus size={18} />
            </button>
          ) : (
            <button
              onClick={() => {
                setMode("idle");
                setSelectedMenu(null);
              }}
              className="text-gray-400 hover:text-gray-600 transition-all"
            >
              <X size={18} />
            </button>
          )}
        </div>

        {/* Content */}
        <div
          className={`flex-1 p-6 ${
            mode === "idle"
              ? "flex items-center justify-center"
              : "overflow-visible"
          }`}
        >
          {mode === "idle" && (
            <div className="text-[#9CA3AF] text-sm border border-dashed border-[#D1D5DB] rounded-xl w-full h-[280px] flex items-center justify-center">
              Add Menu here
            </div>
          )}
          {mode === "add" && <MenuForm onAdd={handleAddMenu} />}
          {mode === "view" && selectedMenu && (
            <MenuDetail
              menu={selectedMenu}
              onEdit={() => setMode("edit")}
              onDelete={() => setShowDelete(true)}
            />
          )}
          {mode === "edit" && selectedMenu && (
            <div className="overflow-visible w-full">
              <MenuForm editData={selectedMenu} onUpdate={handleUpdateMenu} />
            </div>
          )}
        </div>
      </div>

      {/* Delete Modal */}
      {showDelete && selectedMenu && (
        <DeleteModal
          name={selectedMenu.name}
          onCancel={() => setShowDelete(false)}
          onConfirm={() => handleDelete(selectedMenu.id)}
        />
      )}

      {/* Toast Notification */}
      {toast && (
        <Toast
          type={toast.type}
          message={toast.message}
          onClose={() => setToast(null)}
        />
      )}
    </div>
  );
}
