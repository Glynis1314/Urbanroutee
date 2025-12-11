import axios from "axios";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export default function PassengerDashboard() {
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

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
        Welcome, {user.name} (Passenger)
      </h1>

      <div className="space-y-4">

        <button
          onClick={() => navigate("/request-carpool")}
          className="w-full text-left bg-primary/20 border border-primary px-6 py-4 rounded-xl hover:bg-primary/40 transition"
        >
          Request Carpool
        </button>

        <button
          onClick={() => navigate("/schedules")}
          className="w-full text-left bg-primary/20 border border-primary px-6 py-4 rounded-xl hover:bg-primary/40 transition"
        >
          View Bus Schedules
        </button>

        <button
          onClick={() => navigate("/matches")}
          className="w-full text-left bg-primary/20 border border-primary px-6 py-4 rounded-xl hover:bg-primary/40 transition"
        >
          View Carpool Matches
        </button>

      </div>
    </div>
  );
}
