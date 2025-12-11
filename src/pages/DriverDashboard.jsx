import axios from "axios";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

export default function DriverDashboard() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const token = localStorage.getItem("token");

    axios
      .get("http://localhost:5000/api/auth/me", {
        headers: { Authorization: "Bearer " + token },
      })
      .then((res) => setUser(res.data))
      .catch(() => {
        alert("Session expired");
        window.location.href = "/login";
      });
  }, []);

  if (!user)
    return <p className="text-white pt-32 text-center">Loading...</p>;

  return (
    <div className="pt-32 max-w-4xl mx-auto text-white">
      <h1 className="text-4xl font-bold text-accent mb-6">
        Welcome, {user.name} (Driver)
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

        {/* ---------------- CREATE BUS SCHEDULE ---------------- */}
        <Link
          to="/create-bus"
          className="bg-primary/20 border border-primary px-6 py-8 rounded-xl hover:bg-primary/40 transition"
        >
          <h2 className="text-2xl font-semibold mb-2">Create Bus Schedule</h2>
          <p>Add and manage institute bus routes.</p>
        </Link>

        {/* ---------------- CREATE CARPOOL RIDE ---------------- */}
        <Link
          to="/create-carpool"
          className="bg-primary/20 border border-primary px-6 py-8 rounded-xl hover:bg-primary/40 transition"
        >
          <h2 className="text-2xl font-semibold mb-2">Create Carpool Ride</h2>
          <p>Share your vehicle route with passengers.</p>
        </Link>

        {/* ---------------- PASSENGERS LIST ---------------- */}
        <Link
          to="/driver-passengers"
          className="bg-primary/20 border border-primary px-6 py-8 rounded-xl hover:bg-primary/40 transition"
        >
          <h2 className="text-2xl font-semibold mb-2">Passengers</h2>
          <p>View all passengers assigned to your buses or carpools.</p>
        </Link>

      </div>
    </div>
  );
}
