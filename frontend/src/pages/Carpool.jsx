import { useState } from "react";
import axios from "axios";
import Map from "../components/Map";
import { geocode } from "../utils/geocode";

export default function Carpool() {
  const [startInput, setStartInput] = useState("");
  const [endInput, setEndInput] = useState("");
  const [startCoords, setStartCoords] = useState(null);
  const [endCoords, setEndCoords] = useState(null);
  const [time, setTime] = useState("");
  const [message, setMessage] = useState("");

  const previewRoute = async () => {
    const start = await geocode(startInput);
    const end = await geocode(endInput);

    if (!start || !end) {
      setMessage("Could not find locations. Try another name.");
      return;
    }

    setStartCoords(start);
    setEndCoords(end);
  };

  const submitRequest = async (e) => {
    e.preventDefault();

    try {
      const token = localStorage.getItem("token");

      await axios.post(
        "http://localhost:5000/api/carpool/request",
        { start: startInput, end: endInput, time },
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
            value={startInput}
            onChange={(e) => setStartInput(e.target.value)}
            className="w-full bg-dark border border-primary/30 text-white px-4 py-3 rounded-xl"
          />

          <input
            type="text"
            placeholder="End Location"
            value={endInput}
            onChange={(e) => setEndInput(e.target.value)}
            className="w-full bg-dark border border-primary/30 text-white px-4 py-3 rounded-xl"
          />

          <button
            type="button"
            onClick={previewRoute}
            className="w-full btn-secondary"
          >
            Preview Route
          </button>

          <input
            type="time"
            value={time}
            onChange={(e) => setTime(e.target.value)}
            className="w-full bg-dark border border-primary/30 text-white px-4 py-3 rounded-xl"
          />

          <button className="w-full btn-primary">Submit Request</button>
        </form>

        {message && (
          <p className="text-center text-purple-300 mt-4">{message}</p>
        )}

        {startCoords && endCoords && (
          <div className="mt-10">
            <h2 className="text-xl font-semibold text-accent mb-4">
              Route Preview
            </h2>
            <Map start={startCoords} end={endCoords} />
          </div>
        )}

      </div>
    </div>
  );
}
