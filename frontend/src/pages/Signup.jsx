import { useState } from "react";
import axios from "axios";

export default function Signup() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");

  const handleSignup = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post("http://localhost:5000/api/auth/register", {
        name,
        email,
        password,
      });

      setMessage("Account created successfully!");

      // Redirect to login page after signup
      setTimeout(() => {
        window.location.href = "/login";
      }, 1500);

    } catch (err) {
      setMessage("Signup failed. Email may already exist.");
    }
  };

  return (
    <div className="min-h-screen bg-secondary flex justify-center items-center px-6">
      <div className="bg-black/40 backdrop-blur-xl p-10 rounded-2xl shadow-xl w-full max-w-md border border-primary/30">

        {/* Title */}
        <h1 className="text-4xl font-bold text-center text-accent mb-6">
          Create an Account
        </h1>

        {/* Form */}
        <form onSubmit={handleSignup} className="space-y-5">

          <input
            type="text"
            placeholder="Full Name"
            className="w-full bg-dark border border-primary/30 text-white px-4 py-3 rounded-xl focus:outline-none focus:border-primary"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />

          <input
            type="email"
            placeholder="Email"
            className="w-full bg-dark border border-primary/30 text-white px-4 py-3 rounded-xl focus:outline-none focus:border-primary"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            type="password"
            placeholder="Password"
            className="w-full bg-dark border border-primary/30 text-white px-4 py-3 rounded-xl focus:outline-none focus:border-primary"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <button className="w-full btn-primary">Create Account</button>
        </form>

        {message && (
          <p className="text-center text-purple-300 mt-4">{message}</p>
        )}

        {/* Login Link */}
        <p className="text-gray-400 text-center mt-6">
          Already have an account?{" "}
          <a href="/login" className="text-accent hover:underline">
            Login here
          </a>
        </p>
      </div>
    </div>
  );
}
