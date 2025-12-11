// pages/Carpool.jsx (FIXED - NO BLANK PAGE)
import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import LocationAutocomplete from "../components/LocationAutocomplete";
import RouteMap from "../components/RouteMap";
import "../styles/Carpool.css";

export default function Carpool() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [showMapPicker, setShowMapPicker] = useState(false);
  const [mapPickerFor, setMapPickerFor] = useState(null);

  const [startLocation, setStartLocation] = useState(null);
  const [endLocation, setEndLocation] = useState(null);
  const [time, setTime] = useState("");

  const handleStartLocationSelect = (location) => {
    try {
      console.log("Start location selected:", location);
      setStartLocation(location);
      setMessage("");
    } catch (err) {
      console.error("Error setting start location:", err);
      setMessage("❌ Error selecting start location");
    }
  };

  const handleEndLocationSelect = (location) => {
    try {
      console.log("End location selected:", location);
      setEndLocation(location);
      setMessage("");
    } catch (err) {
      console.error("Error setting end location:", err);
      setMessage("❌ Error selecting end location");
    }
  };

  const handleOpenMapPicker = (locationType) => {
    try {
      if (!startLocation || !endLocation) {
        setMessage("⚠️ Please select both locations first to view map");
        return;
      }
      setMapPickerFor(locationType);
      setShowMapPicker(true);
    } catch (err) {
      console.error("Error opening map picker:", err);
      setMessage("❌ Error opening map");
    }
  };

  const handlePinSelect = (location) => {
    try {
      console.log("Pin selected:", location);
      if (mapPickerFor === "start") {
        handleStartLocationSelect(location);
      } else if (mapPickerFor === "end") {
        handleEndLocationSelect(location);
      }
      setShowMapPicker(false);
      setMapPickerFor(null);
      setMessage("✅ Location updated from map");
    } catch (err) {
      console.error("Error selecting pin:", err);
      setMessage("❌ Error updating location");
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      // Validation
      if (!startLocation) {
        setMessage("⚠️ Please select a start location");
        return;
      }

      if (!endLocation) {
        setMessage("⚠️ Please select an end location");
        return;
      }

      if (!time) {
        setMessage("⚠️ Please select a departure time");
        return;
      }

      if (
        startLocation.lat === endLocation.lat &&
        startLocation.lng === endLocation.lng
      ) {
        setMessage("⚠️ Start and end locations cannot be the same");
        return;
      }

      setLoading(true);
      setMessage("");

      const token = localStorage.getItem("token");

      const response = await axios.post(
        "http://localhost:5000/api/carpool/request",
        {
          start: startLocation.label,
          end: endLocation.label,
          time: time,
          startCoords: {
            lat: startLocation.lat,
            lng: startLocation.lng,
          },
          endCoords: {
            lat: endLocation.lat,
            lng: endLocation.lng,
          },
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      console.log("Carpool created:", response.data);
      setMessage("✅ Carpool request created successfully!");

      // Reset form
      setStartLocation(null);
      setEndLocation(null);
      setTime("");

      // Redirect to matches after 1.5 seconds
      setTimeout(() => {
        navigate("/matches");
      }, 1500);
    } catch (err) {
      const errorMsg =
        err.response?.data?.error || "Failed to create carpool request";
      setMessage(`❌ ${errorMsg}`);
      console.error("Carpool creation error:", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="carpool-page">
      <div className="carpool-container">
        <div className="carpool-card">
          <div className="carpool-header">
            <h1 className="carpool-title">Create Carpool Request</h1>
            <p className="carpool-subtitle">
              Enter your travel details and find matching passengers
            </p>
          </div>

          <form onSubmit={handleSubmit} className="carpool-form">
            {/* Start Location */}
            <div className="form-group">
              <label className="form-label">📍 Start Location</label>
              <LocationAutocomplete
                onSelect={handleStartLocationSelect}
                placeholder="E.g., Kalina, Colaba, Santa Cruz..."
                onMapOpen={() => handleOpenMapPicker("start")}
              />
              {startLocation && (
                <div className="selected-location">
                  ✓ {startLocation.label}
                </div>
              )}
            </div>

            {/* End Location */}
            <div className="form-group">
              <label className="form-label">📍 End Location</label>
              <LocationAutocomplete
                onSelect={handleEndLocationSelect}
                placeholder="E.g., Bandra, Dadar, Powai..."
                onMapOpen={() => handleOpenMapPicker("end")}
              />
              {endLocation && (
                <div className="selected-location">
                  ✓ {endLocation.label}
                </div>
              )}
            </div>

            {/* Route Map - Only show if both locations selected and NOT in picker mode */}
            {startLocation && endLocation && !showMapPicker && (
              <div className="map-section">
                <RouteMap
                  startLocation={startLocation}
                  endLocation={endLocation}
                  onPinSelect={handlePinSelect}
                  showMapPicker={true}
                />
              </div>
            )}

            {/* Departure Time */}
            <div className="form-group">
              <label className="form-label">⏰ Departure Time</label>
              <input
                type="time"
                value={time}
                onChange={(e) => setTime(e.target.value)}
                className="time-input"
                required
              />
            </div>

            {/* Message Display */}
            {message && (
              <div
                className={`message ${
                  message.includes("✅") ? "success" : "error"
                }`}
              >
                {message}
              </div>
            )}

            {/* Submit Button */}
            <button 
              type="submit" 
              disabled={loading} 
              className="submit-btn"
            >
              {loading ? "Creating request..." : "Create Carpool Request"}
            </button>
          </form>

          {/* Info Box */}
          <div className="info-box">
            <h3>💡 How it works:</h3>
            <ul>
              <li>Start typing a location to see suggestions</li>
              <li>Click 📍 button or select location to view map</li>
              <li>Use 📍 Place Pin button to manually select on map</li>
              <li>Set your departure time</li>
              <li>The system will auto-match within 1 minute</li>
            </ul>
          </div>
        </div>
      </div>

      {/* Map Picker Modal - Only render when explicitly needed */}
      {showMapPicker && startLocation && endLocation && (
        <div className="map-picker-modal">
          <div 
            className="modal-overlay" 
            onClick={() => setShowMapPicker(false)} 
          />
          <div className="modal-content">
            <div className="modal-header">
              <h3>Pick Location on Map</h3>
              <button
                type="button"
                className="modal-close"
                onClick={() => setShowMapPicker(false)}
              >
                ✕
              </button>
            </div>
            <RouteMap
              startLocation={startLocation}
              endLocation={endLocation}
              onPinSelect={handlePinSelect}
              showMapPicker={true}
            />
          </div>
        </div>
      )}
    </div>
  );
}