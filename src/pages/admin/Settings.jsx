//src/pages/admin/Settings.jsx
import React, { useEffect, useState } from "react";
import axios from "axios";
import { Trash2 } from "lucide-react";

export default function AdminSettings() {
  const [profile, setProfile] = useState({
    email: "",
    username: "",
    role: "Admin",
    status: "",
    language: "",
    profile_image: "", // ⬅️ tambahkan field foto
  });

  const [password, setPassword] = useState("");
  const [appearance, setAppearance] = useState({
    mode: "Light Mode",
    fontSize: "16 px",
    zoom: "100",
  });

  const [isChanged, setIsChanged] = useState(false);
  const [saved, setSaved] = useState(false);
  const [preview, setPreview] = useState(null);
  const token = localStorage.getItem("token");

  // Ambil data admin
  useEffect(() => {
    if (!token) return;
    axios
      .get("http://localhost:8000/api/users/profile", {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then((res) => setProfile(res.data))
      .catch((err) => console.error("❌ Error fetching admin profile:", err));
  }, []);

  // Tema tampilan
  useEffect(() => {
    const html = document.documentElement;
    const theme = appearance.mode === "Dark Mode" ? "dark" : "light";
    html.classList.remove("light", "dark");
    html.classList.add(theme);
    html.setAttribute("data-theme", theme);
    localStorage.setItem("theme", theme);
  }, [appearance.mode]);

  // Ganti foto profil
  const handleFileUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    if (!file.type.startsWith("image/")) return;

    const dataUrl = await readFile(file);
    const payload = {
      newPhotoProfile : dataUrl
    };

    try {
      const token = localStorage.getItem("token");
      const uploadRes = await axios.put(
        "http://localhost:8000/api/users/photo-profile",
        payload,
        {
          headers: token ? { Authorization: `Bearer ${token}` } : {},
        }
      );

      setProfile((prev) => ({ 
        ...prev, 
        profile_image: uploadRes.data.profile_image 
      }));
      alert("✅ Profile picture updated!");
      setPreview(uploadRes.data.profile_image);
    } catch (err) {
      console.error("❌ Upload failed:", err);
      alert("Upload failed");
    }
  };

  const readFile = (file) =>
    new Promise((resolve) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result);
      reader.readAsDataURL(file);
    });

  // Hapus foto profil
  const handleDeletePhoto = async () => {
    try {
      const token = localStorage.getItem("token");
      await axios.put(
        "http://localhost:8000/api/users/photo-profile",
        { newPhotoProfile : 'blank' },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setProfile((prev) => ({ ...prev, profile_image: "" }));
      setPreview(null);
      alert("🗑️ Profile picture deleted!");
    } catch (err) {
      console.error("❌ Delete error:", err);
    }
  };

  // Simpan perubahan akun
  const handleSave = async () => {
    try {
      await axios.put(
        "http://localhost:8000/api/users/profile",
        {
          email: profile.email,
          username: profile.username,
          status: profile.status,
          language: profile.language,
          profile_image: profile.profile_image,
          preference_mode: appearance.mode === "Dark Mode" ? "dark" : "light",
          font_size: appearance.fontSize,
          zoom_display: appearance.zoom,
        },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      setIsChanged(false);
      setSaved(true);
      setTimeout(() => setSaved(false), 2000);
    } catch (err) {
      console.error("❌ Error saving admin settings:", err);
    }
  };

  const handleInputChange = (key, value) => {
    setProfile((prev) => ({ ...prev, [key]: value }));
    setIsChanged(true);
  };

  const handleAppearanceChange = (key, value) => {
    setAppearance((prev) => ({ ...prev, [key]: value }));
    setIsChanged(true);
  };

  return (
    <div className="bg-white dark:bg-gray-900 rounded-2xl shadow-sm p-8 text-gray-800 dark:text-gray-100 transition-colors">
      <h1 className="text-2xl font-semibold mb-6">Settings</h1>

      {/* === ACCOUNT === */}
      <section className="border-b border-gray-200 dark:border-gray-700 pb-6 mb-6">
        <h2 className="text-lg font-semibold mb-4">Account</h2>

        {/* Foto profil */}
        <div className="flex flex-col md:flex-row items-start md:items-center gap-6 mb-6">
          <div className="flex items-center gap-4">
            <img
              src={
                preview ||
                (profile.profile_image
                ? profile.profile_image
                  : "/assets/images/ng-barista.jpg")
              }
              alt="Profile"
              className="w-24 h-24 rounded-full object-cover border"
            />
            <div className="flex flex-col sm:flex-row gap-2">
              <label className="px-4 py-2 bg-[#4B6BFB] text-white rounded-lg text-sm cursor-pointer hover:bg-blue-700">
                Change Picture
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleFileUpload}
                  className="hidden"
                />
              </label>
              <button
                onClick={handleDeletePhoto}
                className="flex items-center justify-center px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg text-sm hover:bg-gray-100 dark:hover:bg-gray-800"
              >
                <Trash2 size={16} className="mr-1" /> Delete Picture
              </button>
            </div>
          </div>
        </div>

        {/* Data akun */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Input
            label="Email"
            value={profile.email}
            onChange={(e) => handleInputChange("email", e.target.value)}
          />
          <Input
            label="Username"
            value={profile.username}
            onChange={(e) => handleInputChange("username", e.target.value)}
          />
          <Input label="Role" value={profile.role} readOnly />
          <Input
            label="Status"
            value={profile.status}
            onChange={(e) => handleInputChange("status", e.target.value)}
          />
          <Select
            label="Language"
            value={profile.language}
            options={["English", "Indonesian"]}
            onChange={(e) =>
              handleInputChange("language", e.target.value)
            }
          />
        </div>
      </section>

      {/* === Password Section === */}
      <section className="border-b border-gray-200 dark:border-gray-700 pb-6 mb-6">
        <h2 className="text-lg font-semibold mb-4">Password</h2>

        <div className="max-w-md">
          <Input
            label="Password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <button
            onClick={async () => {
              if (!password) return alert("Please enter a new password");
              try {
                await axios.put(
                  "http://localhost:8000/api/users/password",
                  { newPassword: password },
                  { headers: { Authorization: `Bearer ${token}` } }
                );
                alert("✅ Password changed successfully");
                setPassword("");
              } catch (err) {
                console.error("❌ Error changing password:", err);
              }
            }}
            className="mt-3 px-4 py-2 bg-[#4B6BFB] text-white rounded-lg text-sm hover:bg-blue-700 w-fit"
          >
            Change Password
          </button>
        </div>
      </section>

      {/* === APPEARANCE === */}
      <section>
        <h2 className="text-lg font-semibold mb-4">Appearance</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <Select
            label="Preference Mode"
            value={appearance.mode}
            options={["Light Mode", "Dark Mode"]}
            onChange={(e) =>
              handleAppearanceChange("mode", e.target.value)
            }
          />
          <Select
            label="Font Size"
            value={appearance.fontSize}
            options={["14 px", "16 px", "18 px"]}
            onChange={(e) =>
              handleAppearanceChange("fontSize", e.target.value)
            }
          />
          <Select
            label="Zoom Display"
            value={appearance.zoom}
            options={["90", "100", "110"]}
            onChange={(e) =>
              handleAppearanceChange("zoom", e.target.value)
            }
          />
        </div>
        <button
          onClick={handleSave}
          disabled={!isChanged}
          className={`px-5 py-2 rounded-lg text-sm font-medium transition ${
            isChanged
              ? "bg-[#4B6BFB] text-white hover:bg-blue-700"
              : "bg-gray-200 text-gray-500 cursor-not-allowed"
          }`}
        >
          Save Changes
        </button>
        {saved && (
          <span className="ml-3 text-green-500 text-sm font-medium">
            ✅ Saved successfully
          </span>
        )}
      </section>
    </div>
  );
}

/* Components */
const Input = ({ label, type = "text", value, onChange, readOnly }) => (
  <div className="flex flex-col">
    <label className="text-sm text-gray-600 dark:text-gray-300 mb-1">
      {label}
    </label>
    <input
      type={type}
      value={value}
      onChange={onChange}
      readOnly={readOnly}
      className="border border-gray-300 dark:border-gray-600 rounded-lg px-3 py-2 text-sm bg-white dark:bg-gray-800 focus:ring-2 focus:ring-blue-200 outline-none"
    />
  </div>
);

const Select = ({ label, value, options, onChange }) => (
  <div className="flex flex-col">
    <label className="text-sm text-gray-600 dark:text-gray-300 mb-1">
      {label}
    </label>
    <select
      value={value}
      onChange={onChange}
      className="border border-gray-300 dark:border-gray-600 rounded-lg px-3 py-2 text-sm bg-white dark:bg-gray-800 focus:ring-2 focus:ring-blue-200 outline-none"
    >
      {options.map((opt) => (
        <option key={opt}>{opt}</option>
      ))}
    </select>
  </div>
);
