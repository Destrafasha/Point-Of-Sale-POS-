import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import axios from "axios";
import Logo from "../components/Logo";
import Input from "../components/Input";
import Button from "../components/Button";

export default function ResetPassword() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const API_BASE = import.meta.env.VITE_API_BASE || "http://localhost:8000";

  const handleReset = async (e) => {
    e.preventDefault();
    if (!email) {
      setMessage("Please enter your email address.");
      return;
    }

    try {
      setLoading(true);
      await axios.post(`${API_BASE}/api/auth/request-reset`, {
        email,
      });
      setLoading(false);
      setMessage("A reset token has been sent to your email.");
      navigate("/confirm-reset-password")
    } catch (err) {
      console.error("❌ Reset pass error:", err);
      setLoading(false);
      const msg =
        err?.response?.data?.message ||
        (err?.response?.status === 400
          ? "Invalid email."
          : "Failed to connect to server.");
      setMessage(msg);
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
          <h1 className="text-3xl font-semibold mt-6 text-gray-800">Reset Password</h1>
          <p className="text-gray-500 mt-2 text-sm text-center">
            Enter your email and we’ll send a link to reset your password.
          </p>
        </div>

        <form onSubmit={handleReset} className="w-[80%] mt-6 flex flex-col gap-4">
          <Input
            label="Email"
            type="email"
            placeholder="Email address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          {message && <p className="text-sm text-center text-blue-600">{message}</p>}

          <Button 
          type="submit" 
          disabled={loading}
          className="bg-blue-600 text-white py-3 rounded-md w-full">
            {loading ? "Send Reset token to email..." : "Send Reset Token"}
          </Button>

          <p className="text-center text-sm text-gray-600">
            Back to{" "}
            <Link to="/login" className="text-blue-600 font-medium">
              Login
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
}