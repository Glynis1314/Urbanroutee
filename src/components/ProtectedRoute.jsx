import { Navigate } from "react-router-dom";

export function DriverOnly({ children }) {
  const token = localStorage.getItem("token");
  const role = localStorage.getItem("role");

  // not logged in → send to login
  if (!token) return <Navigate to="/login" />;

  // logged in but not driver → send to passenger dashboard
  if (role !== "driver") return <Navigate to="/passenger-dashboard" />;

  return children;
}

export function PassengerOnly({ children }) {
  const token = localStorage.getItem("token");
  const role = localStorage.getItem("role");

  // not logged in → send to login
  if (!token) return <Navigate to="/login" />;

  // logged in but not passenger → send to driver dashboard
  if (role !== "passenger") return <Navigate to="/driver-dashboard" />;

  return children;
}
