import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function Signup() {
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [role, setRole] = useState("passenger");

  const [password, setPassword] = useState("");
  const [confirmPwd, setConfirmPwd] = useState("");
  const [pwdVisible, setPwdVisible] = useState(false);
  const [confirmVisible, setConfirmVisible] = useState(false);

  const [strength, setStrength] = useState("");

  // Password Strength Logic
  const checkStrength = (pwd) => {
    if (pwd.length < 6) return "weak";
    if (pwd.match(/[A-Z]/) && pwd.match(/[0-9]/) && pwd.length >= 8)
      return "strong";
    return "medium";
  };

  const handlePasswordChange = (e) => {
    const pwd = e.target.value;
    setPassword(pwd);
    setStrength(checkStrength(pwd));
  };

  // Submit Signup
  const handleSignup = async () => {
    if (strength === "weak") {
      alert("Password is too weak. Add more characters.");
      return;
    }

    if (password !== confirmPwd) {
      alert("Passwords do not match!");
      return;
    }

    try {
      await axios.post("http://localhost:5000/api/auth/register", {
        name,
        email,
        password,
        role,
      });

      alert("Signup successful!");
      navigate("/login");
    } catch (err) {
      alert(err.response?.data?.error || "Signup failed");
    }
  };

  // Password strength bar colors
  const barColor =
    strength === "weak"
      ? "#ff4444"
      : strength === "medium"
      ? "#ffbb33"
      : "#00C851";

  const barWidth =
    strength === "weak" ? "33%" : strength === "medium" ? "66%" : "100%";

  return (
    <div className="pt-32 max-w-md mx-auto text-white">
      <h1 className="text-4xl font-bold text-accent mb-8 text-center">
        Create Your Account
      </h1>

      <div className="bg-black/40 p-6 rounded-2xl border border-primary/30 backdrop-blur-xl shadow-2xl">

        {/* Full Name */}
        <input
          type="text"
          placeholder="Full Name"
          className="w-full p-3 rounded mb-4 bg-dark border border-primary/20"
          onChange={(e) => setName(e.target.value)}
        />

        {/* Email */}
        <input
          type="email"
          placeholder="Email"
          className="w-full p-3 rounded mb-4 bg-dark border border-primary/20"
          onChange={(e) => setEmail(e.target.value)}
        />

        {/* Password Field */}
        <div className="relative mb-2">
          <input
            type={pwdVisible ? "text" : "password"}
            placeholder="Password"
            className="w-full p-3 rounded bg-dark border border-primary/20"
            value={password}
            onChange={handlePasswordChange}
          />

          {/* Eye icon */}
          <span
            className="absolute right-3 top-3 cursor-pointer text-gray-400"
            onClick={() => setPwdVisible(!pwdVisible)}
          >
            {pwdVisible ? "🙈" : "👁️"}
          </span>
        </div>

        {/* Strength Bar */}
        {password && (
          <>
            <div
              className="h-2 rounded-full transition-all duration-300 mb-1"
              style={{ backgroundColor: barColor, width: barWidth }}
            ></div>

            <p className="text-sm mb-3">
              {strength === "weak" && (
                <span className="text-red-400">Weak — Add more characters</span>
              )}
              {strength === "medium" && (
                <span className="text-yellow-300">
                  Medium — Add uppercase & numbers
                </span>
              )}
              {strength === "strong" && (
                <span className="text-green-400">Strong password ✔</span>
              )}
            </p>
          </>
        )}

        {/* Confirm Password */}
        <div className="relative mb-6">
          <input
            type={confirmVisible ? "text" : "password"}
            placeholder="Confirm Password"
            className="w-full p-3 rounded bg-dark border border-primary/20"
            value={confirmPwd}
            onChange={(e) => setConfirmPwd(e.target.value)}
          />

          {/* Eye icon */}
          <span
            className="absolute right-3 top-3 cursor-pointer text-gray-400"
            onClick={() => setConfirmVisible(!confirmVisible)}
          >
            {confirmVisible ? "🙈" : "👁️"}
          </span>
        </div>

        {/* Role Dropdown */}
        <select
          className="w-full p-3 rounded mb-6 bg-dark border border-primary/20 text-white"
          onChange={(e) => setRole(e.target.value)}
        >
          <option value="passenger">Passenger</option>
          <option value="driver">Driver</option>
        </select>

        {/* Submit Button */}
        <button
          onClick={handleSignup}
          className="w-full btn-primary py-3 rounded font-semibold hover:bg-purple-700 transition"
        >
          Sign Up
        </button>
      </div>
    </div>
  );
}

