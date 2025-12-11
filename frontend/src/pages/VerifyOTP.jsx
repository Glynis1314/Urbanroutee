import { useState } from "react";
import axios from "axios";

export default function VerifyOTP() {
  const [otp, setOtp] = useState("");
  const [message, setMessage] = useState("");

  const verifyOTP = async () => {
    try {
      const email = localStorage.getItem("resetEmail");

      await axios.post("http://localhost:5000/api/auth/verify-otp", {
        email,
        otp
      });

      setMessage("OTP Verified!");

      setTimeout(() => {
        window.location.href = "/reset-password";
      }, 1200);

    } catch (err) {
      setMessage(err.response?.data?.error || "Invalid OTP");
    }
  };

  return (
    <div className="min-h-screen bg-secondary flex justify-center items-center px-6">
      <div className="bg-black/40 backdrop-blur-xl p-10 rounded-2xl shadow-xl w-full max-w-md border border-primary/30">

        <h1 className="text-3xl font-bold text-center text-accent mb-6">
          Enter OTP
        </h1>

        <input
          type="text"
          placeholder="Enter OTP"
          className="w-full bg-dark border border-primary/30 text-white px-4 py-3 rounded-xl mb-4"
          onChange={(e) => setOtp(e.target.value)}
        />

        <button onClick={verifyOTP} className="w-full btn-primary">
          Verify OTP
        </button>

        {message && (
          <p className="text-center text-purple-300 mt-4">{message}</p>
        )}
      </div>
    </div>
  );
}

