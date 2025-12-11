import { useState } from "react";
import axios from "axios";

export default function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const sendOTP = async () => {
    try {
      await axios.post("http://localhost:5000/api/auth/send-otp", { email });

      // Save email for next step
      localStorage.setItem("resetEmail", email);

      setMessage("OTP sent to your email!");

      setTimeout(() => {
        window.location.href = "/verify-otp";
      }, 1200);

    } catch (err) {
      setMessage(err.response?.data?.error || "Failed to send OTP");
    }
  };

  return (
    <div className="min-h-screen bg-secondary flex justify-center items-center px-6">
      <div className="bg-black/40 backdrop-blur-xl p-10 rounded-2xl shadow-xl w-full max-w-md border border-primary/30">

        <h1 className="text-3xl font-bold text-center text-accent mb-6">
          Forgot Password
        </h1>

        <input
          type="email"
          placeholder="Enter your email"
          className="w-full bg-dark border border-primary/30 text-white px-4 py-3 rounded-xl mb-4"
          onChange={(e) => setEmail(e.target.value)}
        />

        <button onClick={sendOTP} className="w-full btn-primary">
          Send OTP
        </button>

        {message && (
          <p className="text-center text-purple-300 mt-4">{message}</p>
        )}
      </div>
    </div>
  );
}
