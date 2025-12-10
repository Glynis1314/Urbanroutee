import { useEffect, useState } from "react";
import axios from "axios";

export default function Dashboard() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const token = localStorage.getItem("token");

    if (!token) {
      window.location.href = "/login";
      return;
    }

    // Decode token or fetch user if needed
    axios
      .get("http://localhost:5000/api/auth/me", {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then(res => setUser(res.data))
      .catch(() => window.location.href = "/login");
  }, []);

  return (
    <div className="min-h-screen bg-secondary text-white pt-28 px-6">
      <div className="max-w-4xl mx-auto">

        <h1 className="text-4xl font-bold text-accent mb-6">
          Welcome to UrbanRoute
        </h1>

        {user && (
          <p className="text-gray-300 text-lg mb-8">
            Logged in as <span className="text-primary">{user.name}</span>
          </p>
        )}

        <div className="grid md:grid-cols-2 gap-6">
          <a href="/carpool" className="bg-dark p-6 rounded-2xl border border-primary/30 hover:border-primary transition shadow-lg">
            <h2 className="text-2xl font-semibold text-accent">Create Carpool Request</h2>
            <p className="text-gray-400 mt-2">Find commuters near you</p>
          </a>

          <a href="/matches" className="bg-dark p-6 rounded-2xl border border-primary/30 hover:border-primary transition shadow-lg">
            <h2 className="text-2xl font-semibold text-accent">View Matches</h2>
            <p className="text-gray-400 mt-2">See optimized route pairings</p>
          </a>
        </div>
      </div>
    </div>
  );
}
