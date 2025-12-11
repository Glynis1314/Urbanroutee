import { useState } from "react";
import axios from "axios";
import Map from "../components/Map";
import { geocode } from "../utils/geocode";

export default function CreateBus() {
  const [startInput, setStartInput] = useState("");
  const [endInput, setEndInput] = useState("");
  const [time, setTime] = useState("");
  const [capacity, setCapacity] = useState("");
  const [message, setMessage] = useState("");

  const [startCoords, setStartCoords] = useState(null);
  const [endCoords, setEndCoords] = useState(null);

  // Preview route on map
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

  const submitSchedule = async (e) => {
    e.preventDefault();
    const token = localStorage.getItem("token");

    try {
      await axios.post(
        "http://localhost:5000/api/bus/create",
        {
          start: startInput,
          end: endInput,
          time,
          capacity,
        },
        {
          headers: { Authorization: "Bearer " + token },
        }
      );

      setMessage("Bus Schedule Created Successfully!");
    } catch (err) {
      setMessage("Failed to create schedule.");
    }
  };

  return (
    <div className="min-h-screen bg-secondary text-white flex justify-center items-center pt-28 px-6">
      <div className="bg-black/40 backdrop-blur-xl p-10 rounded-2xl shadow-xl w-full max-w-2xl border border-primary/30">

        <h1 className="text-4xl font-bold text-center text-accent mb-8">
          Create Bus Schedule
        </h1>

        <form className="space-y-6" onSubmit={submitSchedule}>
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

          <input
            type="number"
            placeholder="Bus Capacity"
            value={capacity}
            onChange={(e) => setCapacity(e.target.value)}
            className="w-full bg-dark border border-primary/30 text-white px-4 py-3 rounded-xl"
          />

          <button className="w-full btn-primary">Create Schedule</button>
        </form>

        {message && <p className="text-center text-purple-300 mt-4">{message}</p>}

        {/* MAP SECTION */}
        {startCoords && endCoords && (
          <div className="mt-10">
            <h2 className="text-xl font-semibold text-accent mb-4">Route Preview</h2>
            <Map start={startCoords} end={endCoords} />
          </div>
        )}
      </div>
    </div>
  );
}
