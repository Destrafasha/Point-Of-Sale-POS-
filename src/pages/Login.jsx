import React, { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import axios from "axios";
import Logo from "../components/Logo";
import Input from "../components/Input";
import Button from "../components/Button";

export default function Login() {
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const API_BASE = import.meta.env.VITE_API_BASE || "http://localhost:8000";

  useEffect(() => {
    localStorage.removeItem("userRole");
    localStorage.removeItem("user");
    localStorage.removeItem("token");
    localStorage.removeItem("refreshToken");
  }, []);

  const handleLogin = async (e) => {
    e.preventDefault();

    if (!username || !password) {
      setError("Please enter username and password.");
      return;
    }

    try {
      setLoading(true);
      const res = await axios.post(`${API_BASE}/api/auth/login`, {
        username,
        password,
      });
      setLoading(false);

      const { accessToken, refreshToken } = res.data || {};
      if (!accessToken || !refreshToken) {
        setError("Invalid server response. Please try again.");
        return;
      }

      // Simpan token ke localStorage
      localStorage.setItem("token", accessToken);
      localStorage.setItem("refreshToken", refreshToken);

      // Decode JWT payload
      let payload = {};
      try {
        payload = JSON.parse(atob(accessToken.split(".")[1]));
      } catch (err) {
        console.error("❌ Failed to decode token:", err);
      }

      const role = payload.role || "cashier";
      const userData = { username: payload.username };

      localStorage.setItem("userRole", role);
      localStorage.setItem("user", JSON.stringify(userData));

      // Arahkan berdasarkan role
      navigate(role === "admin" ? "/admin" : "/pos");
    } catch (err) {
      console.error("❌ Login error:", err);
      setLoading(false);
      const msg =
        err?.response?.data?.message ||
        (err?.response?.status === 400
          ? "Invalid username or password."
          : "Failed to connect to server.");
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
      <div className="absolute inset-0 bg-black/20"></div>

      <div
        className="relative z-10 ml-[80px] mt-12 w-[600px] h-[644px] bg-white rounded-[20px] border-4 border-gray-200 shadow-xl p-10 flex flex-col items-center"
        style={{ minWidth: 600 }}
      >
        <div className="flex flex-col items-center w-full">
          <Logo size={48} />
          <h1 className="text-3xl font-semibold mt-6 text-gray-800">
            Welcome Back!
          </h1>
          <p className="text-gray-500 mt-2 text-sm text-center">
            Please enter your username and password here!
          </p>
        </div>

        <form onSubmit={handleLogin} className="w-[80%] mt-6 flex flex-col gap-4">
          <Input
            label="Username"
            placeholder="Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />
          <Input
            label="Password"
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <div className="flex justify-end text-sm">
            <Link to="/reset-password" className="text-blue-600 hover:underline">
              Forgot password?
            </Link>
          </div>

          {error && <p className="text-red-500 text-sm text-center">{error}</p>}

          <Button
            type="submit"
            disabled={loading}
            className={`bg-blue-600 text-white py-3 rounded-md w-full transition ${
              loading ? "opacity-70 cursor-not-allowed" : "hover:bg-blue-700"
            }`}
          >
            {loading ? "Logging in..." : "Login"}
          </Button>

          <p className="text-center text-sm text-gray-600">
            Don’t have an account?{" "}
            <Link to="/register" className="text-blue-600 font-medium">
              Register
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
}
