import { useState } from "react";
import axios from "axios";

export default function ResetPassword() {
  const [newPassword, setNewPassword] = useState("");
  const [message, setMessage] = useState("");

  const resetPassword = async () => {
    try {
      const email = localStorage.getItem("resetEmail");

      await axios.post("http://localhost:5000/api/auth/reset-password", {
        email,
        newPassword
      });

      setMessage("Password reset successful!");

      setTimeout(() => {
        window.location.href = "/login";
      }, 1200);

    } catch (err) {
      setMessage(err.response?.data?.error || "Failed to reset password");
    }
  };

  return (
    <div className="min-h-screen bg-secondary flex justify-center items-center px-6">
      <div className="bg-black/40 backdrop-blur-xl p-10 rounded-2xl shadow-xl w-full max-w-md border border-primary/30">

        <h1 className="text-3xl font-bold text-center text-accent mb-6">
          Reset Password
        </h1>

        <input
          type="password"
          placeholder="Enter new password"
          className="w-full bg-dark border border-primary/30 text-white px-4 py-3 rounded-xl mb-4"
          onChange={(e) => setNewPassword(e.target.value)}
        />

        <button onClick={resetPassword} className="w-full btn-primary">
          Reset Password
        </button>

        {message && (
          <p className="text-center text-purple-300 mt-4">{message}</p>
        )}
      </div>
    </div>
  );
}
