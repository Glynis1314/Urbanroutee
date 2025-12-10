import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function Signup() {
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("passenger"); // default role

  const handleSignup = async () => {
    try {
      const res = await axios.post("http://localhost:5000/api/auth/register", {
        name,
        email,
        password,
        role
      });

      alert("Signup successful!");
      navigate("/login");

    } catch (err) {
      alert(err.response?.data?.error || "Signup failed");
    }
  };

  return (
    <div className="pt-32 max-w-md mx-auto text-white">
      <h1 className="text-4xl font-bold text-accent mb-8 text-center">
        Create Your Account
      </h1>

      <div className="bg-dark p-6 rounded-2xl border border-primary/30">

        <input
          type="text"
          placeholder="Full Name"
          className="w-full p-3 rounded mb-4 bg-black/40 border border-primary/20"
          onChange={(e) => setName(e.target.value)}
        />

        <input
          type="email"
          placeholder="Email"
          className="w-full p-3 rounded mb-4 bg-black/40 border border-primary/20"
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          className="w-full p-3 rounded mb-4 bg-black/40 border border-primary/20"
          onChange={(e) => setPassword(e.target.value)}
        />

        {/* ROLE DROPDOWN */}
        <select
          className="w-full p-3 rounded mb-6 bg-black/40 border border-primary/20 text-white"
          onChange={(e) => setRole(e.target.value)}
        >
          <option value="passenger">Passenger</option>
          <option value="driver">Driver</option>
        </select>

        <button
          onClick={handleSignup}
          className="w-full bg-primary py-3 rounded font-semibold hover:bg-purple-700 transition"
        >
          Sign Up
        </button>
      </div>
    </div>
  );
}
