import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Signup from "./pages/Signup";

import DriverDashboard from "./pages/DriverDashboard";
import PassengerDashboard from "./pages/PassengerDashboard";

import Carpool from "./pages/Carpool";
import Matches from "./pages/Matches";

import CreateBus from "./pages/CreateBus";
import DriverPassengers from "./pages/DriverPassengers";

import BusSchedules from "./pages/BusSchedules"; // 🔥 MUST EXIST

import { DriverOnly, PassengerOnly } from "./components/ProtectedRoute";

export default function App() {
  return (
    <div className="min-h-screen bg-secondary text-white">
      <Navbar />

      <Routes>

        {/* PUBLIC ROUTES */}
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />

        {/* PASSENGER DASHBOARD */}
        <Route
          path="/passenger-dashboard"
          element={
            <PassengerOnly>
              <PassengerDashboard />
            </PassengerOnly>
          }
        />

        {/* CARPOOL REQUEST PAGE */}
        <Route
          path="/request-carpool"
          element={
            <PassengerOnly>
              <Carpool />
            </PassengerOnly>
          }
        />

        {/* BUS SCHEDULES PAGE */}
        <Route
          path="/schedules"
          element={
            <PassengerOnly>
              <BusSchedules />
            </PassengerOnly>
          }
        />

        {/* CARPOOL MATCHES PAGE */}
        <Route
          path="/matches"
          element={
            <PassengerOnly>
              <Matches />
            </PassengerOnly>
          }
        />

        {/* DRIVER DASHBOARD */}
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

        <Route
          path="/driver-passengers"
          element={
            <DriverOnly>
              <DriverPassengers />
            </DriverOnly>
          }
        />

      </Routes>
    </div>
  );
}

