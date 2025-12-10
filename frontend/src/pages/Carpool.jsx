import { useState } from "react";
import axios from "axios";

export default function Carpool() {
  const [start, setStart] = useState("");
  const [end, setEnd] = useState("");
  const [time, setTime] = useState("");
  const [message, setMessage] = useState("");

  const submitRequest = async (e) => {
    e.preventDefault();

    const token = localStorage.getItem("token");

    try {
      await axios.post(
        "http://localhost:5000/api/carpool/request",
        { start, end, time },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      setMessage("Carpool request created! Redirecting...");
      setTimeout(() => (window.location.href = "/matches"), 1500);
    } catch {
      setMessage("Failed to create request!");
    }
  };

  return (
    <div className="min-h-screen bg-secondary text-white flex justify-center items-center px-6">
      <div className="bg-black/40 backdrop-blur-xl p-10 rounded-2xl shadow-xl w-full max-w-xl border border-primary/30">

        <h1 className="text-4xl font-bold text-center text-accent mb-8">
          Create Carpool Request
        </h1>

        <form className="space-y-6" onSubmit={submitRequest}>
          <input
            type="text"
            placeholder="Start Location"
            className="w-full bg-dark border border-primary/30 text-white px-4 py-3 rounded-xl"
            value={start}
            onChange={(e) => setStart(e.target.value)}
          />

          <input
            type="text"
            placeholder="End Location"
            className="w-full bg-dark border border-primary/30 text-white px-4 py-3 rounded-xl"
            value={end}
            onChange={(e) => setEnd(e.target.value)}
          />

          <input
            type="time"
            className="w-full bg-dark border border-primary/30 text-white px-4 py-3 rounded-xl"
            value={time}
            onChange={(e) => setTime(e.target.value)}
          />

          <button className="w-full btn-primary">Submit Request</button>
        </form>

        {message && <p className="text-center text-purple-300 mt-4">{message}</p>}
      </div>
    </div>
  );
}
