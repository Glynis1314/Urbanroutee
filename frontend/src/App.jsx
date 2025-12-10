import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Dashboard from "./pages/Dashboard";
import Carpool from "./pages/Carpool";
import Matches from "./pages/Matches";

export default function App() {
  return (
    <div className="min-h-screen bg-secondary text-white">
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/carpool" element={<Carpool />} />
        <Route path="/matches" element={<Matches />} />
      </Routes>
    </div>
  );
}
