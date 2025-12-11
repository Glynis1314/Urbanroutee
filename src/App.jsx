import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";

import Home from "./pages/Home";
import About from "./pages/About";
import Login from "./pages/Login";
import Signup from "./pages/Signup";

import DriverDashboard from "./pages/DriverDashboard";
import PassengerDashboard from "./pages/PassengerDashboard";

import Carpool from "./pages/Carpool";
import Matches from "./pages/Matches";

import CreateBus from "./pages/CreateBus";
import DriverPassengers from "./pages/DriverPassengers";

import BusSchedules from "./pages/BusSchedules";
import ForgotPassword from "./pages/ForgotPassword";
import VerifyOTP from "./pages/VerifyOTP";
import ResetPassword from "./pages/ResetPassword";

import { DriverOnly, PassengerOnly } from "./components/ProtectedRoute";

export default function App() {
  return (
    <div className="min-h-screen bg-secondary text-white">
      <Navbar />

      <Routes>

        {/* PUBLIC ROUTES */}
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/verify-otp" element={<VerifyOTP />} />
        <Route path="/reset-password" element={<ResetPassword />} />

        {/* ---------------- PASSENGER ROUTES ---------------- */}
        <Route
          path="/passenger-dashboard"
          element={
            <PassengerOnly>
              <PassengerDashboard />
            </PassengerOnly>
          }
        />

        <Route
          path="/request-carpool"
          element={
            <PassengerOnly>
              <Carpool />
            </PassengerOnly>
          }
        />

        <Route
          path="/matches"
          element={
            <PassengerOnly>
              <Matches />
            </PassengerOnly>
          }
        />

        <Route
          path="/schedules"
          element={
            <PassengerOnly>
              <BusSchedules />
            </PassengerOnly>
          }
        />

        {/* ---------------- DRIVER ROUTES ---------------- */}
        <Route
          path="/driver-dashboard"
          element={
            <DriverOnly>
              <DriverDashboard />
            </DriverOnly>
          }
        />

        <Route
          path="/create-bus"
          element={
            <DriverOnly>
              <CreateBus />
            </DriverOnly>
          }
        />

        {/* Driver creates carpool */}
        <Route
          path="/create-carpool"
          element={
            <DriverOnly>
              <Carpool />
            </DriverOnly>
          }
        />

        <Route
          path="/driver-passengers"
          element={
            <DriverOnly>
              <DriverPassengers />
            </DriverOnly>
          }
        />

        {/* ❌ Removed the broken fallback route:
            <Route path="/carpool" element={<Carpool />} />
        */}

      </Routes>
    </div>
  );
}
