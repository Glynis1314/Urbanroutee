import { useState } from "react";
import axios from "axios";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post("http://localhost:5000/api/auth/login", {
        email,
        password,
      });

      setMessage("Login successful!");

      // Save token + role to localStorage
      localStorage.setItem("token", res.data.token);
      localStorage.setItem("role", res.data.role);

      // Redirect based on role
      if (res.data.role === "driver") {
        window.location.href = "/driver-dashboard";
      } else {
        window.location.href = "/passenger-dashboard";
      }

    } catch (err) {
      setMessage(err.response?.data?.error || "Invalid credentials. Try again.");
    }
  };

  return (
    <div className="min-h-screen bg-secondary flex justify-center items-center px-6">
      <div className="bg-black/40 backdrop-blur-xl p-10 rounded-2xl shadow-xl w-full max-w-md border border-primary/30">

        {/* Title */}
        <h1 className="text-4xl font-bold text-center text-accent mb-6">
          Login
        </h1>

        {/* Form */}
        <form onSubmit={handleLogin} className="space-y-5">

          {/* Email */}
          <input
            type="email"
            placeholder="Email"
            className="w-full bg-dark border border-primary/30 text-white px-4 py-3 rounded-xl focus:outline-none focus:border-primary"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          {/* Password */}
          <input
            type="password"
            placeholder="Password"
            className="w-full bg-dark border border-primary/30 text-white px-4 py-3 rounded-xl focus:outline-none focus:border-primary"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          {/* Submit Button */}
          <button type="submit" className="w-full btn-primary">
            Login
          </button>
        </form>

        {/* ⭐ Forgot Password Link */}
        <p className="text-center mt-3">
          <a href="/forgot-password" className="text-accent hover:underline">
            Forgot Password?
          </a>
        </p>

        {/* Message */}
        {message && (
          <p className="text-center text-purple-300 mt-4">{message}</p>
        )}

        {/* Signup Link */}
        <p className="text-gray-400 text-center mt-6">
          Don't have an account?{" "}
          <a href="/signup" className="text-accent hover:underline">
            Create one
          </a>
        </p>
      </div>
    </div>
  );
}
