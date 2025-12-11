import { useEffect, useState } from "react";
import axios from "axios";

export default function Matches() {
  const [matches, setMatches] = useState([]);

  useEffect(() => {
    const token = localStorage.getItem("token");

    axios
      .get("http://localhost:5000/api/carpool/matches", {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then(res => setMatches(res.data))
      .catch(() => setMatches([]));
  }, []);

  return (
    <div className="min-h-screen bg-secondary text-white pt-28 px-6">
      <div className="max-w-4xl mx-auto">

        <h1 className="text-4xl font-bold text-accent mb-8">
          Your Carpool Matches
        </h1>

        {matches.length === 0 && (
          <p className="text-gray-400">No matches found. Try adjusting your timing or location.</p>
        )}

        <div className="grid gap-6 mt-6">
          {matches.map((m, i) => (
            <div 
              key={i} 
              className="bg-dark p-6 rounded-2xl border border-primary/30 shadow-lg hover:border-primary transition"
            >
              <h2 className="text-2xl text-primary font-bold">{m.name}</h2>

              <p className="text-gray-300 mt-2">
                Distance: <span className="text-accent">{m.distance} km</span>
              </p>

              <p className="text-gray-300">
                Departure Time: <span className="text-accent">{m.time}</span>
              </p>

              <button className="btn-outline mt-4">Request to Join</button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
