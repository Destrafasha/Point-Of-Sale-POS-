import React, { useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import Logo from "../components/Logo";
import Input from "../components/Input";
import Button from "../components/Button";

export default function ConfirmResetPassword() {
  const [newPassword, setnewPassword] = useState("");
  const [confirmnewPassword, setConfirmnewPassword] = useState("");
  const [token, setToken] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const API_BASE = import.meta.env.VITE_API_BASE || "http://localhost:8000";

  const handleConfirmReset = async (e) => {
    e.preventDefault();
    if (!newPassword) {
      setMessage("Please enter your new Password.");
      return;
    }

    if (!confirmnewPassword) {
      setMessage("Please enter your new Password on the confirm field.");
      return;
    }

    if (!token) {
      setMessage("Please enter your Reset Token.");
      return;
    }

    if(newPassword !== confirmnewPassword) {
      setMessage("Password didn't match.");
      return;
    }

    try {
      setLoading(true);
      await axios.post(`${API_BASE}/api/auth/confirm-reset`, {
        newPassword,
        token
      });
      setMessage("Your New Password has been set, please login.");
    } catch (err) {
      console.error("❌ Reset pass error:", err);
      setLoading(false);
      const msg =
        err?.response?.data?.message ||
        (err?.response?.status === 400
          ? "Invalid newPassword."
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
          <h1 className="text-3xl font-semibold mt-6 text-gray-800">Enter New Password</h1>
          <p className="text-gray-500 mt-2 text-sm text-center">
            Enter the token you get in the inbox email and set your new password.
          </p>
        </div>

        <form onSubmit={handleConfirmReset} className="w-[80%] mt-6 flex flex-col gap-4">
          <Input
            label="New Password"
            type="text"
            placeholder="Your New Password"
            value={newPassword}
            onChange={(e) => setnewPassword(e.target.value)}
          />

          <Input
            label="Confirm New Password"
            type="text"
            placeholder="Confirm Your New Password"
            value={confirmnewPassword}
            onChange={(e) => setConfirmnewPassword(e.target.value)}
          />

          <Input
            label="Reset Token"
            type="text"
            placeholder="Enter Reset Token"
            value={token}
            onChange={(e) => setToken(e.target.value)}
          />

          {message && <p className="text-sm text-center text-blue-600">{message}</p>}

          <Button 
          type="submit" 
          disabled={loading}
          className="bg-blue-600 text-white py-3 rounded-md w-full">
            {loading ? "Setting New Password..." : "Set New Password"}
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