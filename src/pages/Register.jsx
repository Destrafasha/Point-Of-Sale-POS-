import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import Logo from "../components/Logo";
import Input from "../components/Input";
import Button from "../components/Button";

export default function Register() {
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  // base url backend
  const API_BASE = import.meta.env.VITE_API_BASE || "http://localhost:8000";

  const handleRegister = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    // validasi form dasar
    if (!username || !email || !password || !confirmPassword) {
      setError("Please fill in all fields.");
      return;
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    try {
      // kirim ke backend
      const res = await axios.post(`${API_BASE}/api/auth/register`, {
        username,
        email,
        password,
      });

      // kalau sukses
      setSuccess(res.data.message || "Registration successful!");
      console.log("✅ Register success:", res.data);

      // redirect ke login setelah 1 detik
      setTimeout(() => navigate("/login"), 1000);
    } catch (err) {
      console.error("❌ Register error:", err);
      const msg =
        err?.response?.data?.message ||
        (err?.response?.status === 400
          ? "User already exists."
          : "Failed to connect to the server.");
      setError(msg);
    }
  };

  return (
    <div
      className="relative min-h-screen flex items-start"
      style={{
        backgroundImage: "url('/assets/images/bg-barista.jpg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      {/* overlay hitam transparan */}
      <div className="absolute inset-0 bg-black/20"></div>

      {/* Card form */}
      <div
        className="relative z-10 ml-[80px] mt-12 w-[600px] h-[700px] bg-white rounded-[20px] border-4 border-gray-200 shadow-xl p-10 flex flex-col items-center"
        style={{ minWidth: 600 }}
      >
        <div className="flex flex-col items-center w-full">
          <Logo size={48} />
          <h1 className="text-3xl font-semibold mt-6 text-gray-800">Create Account</h1>
          <p className="text-gray-500 mt-2 text-sm text-center">
            Please fill your details to sign up!
          </p>
        </div>

        <form
          onSubmit={handleRegister}
          className="w-[80%] mt-6 flex flex-col gap-4"
        >
          <Input
            label="Username"
            placeholder="Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />
          <Input
            label="Email"
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <Input
            label="Password"
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <Input
            label="Confirm Password"
            type="password"
            placeholder="Confirm Password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
          />

          {/* pesan sukses & error */}
          {error && <p className="text-red-500 text-sm text-center">{error}</p>}
          {success && (
            <p className="text-green-600 text-sm text-center">{success}</p>
          )}

          <Button
            type="submit"
            className="bg-blue-600 text-white py-3 rounded-md w-full hover:bg-blue-700 transition"
          >
            Register
          </Button>

          <p className="text-center text-sm text-gray-600">
            Already have an account?{" "}
            <Link to="/login" className="text-blue-600 font-medium">
              Login
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
}