// components/RouteMap.jsx (FIXED - NO BLANK PAGE)
import { useState, useEffect, useRef } from "react";
import L from "leaflet";
import "leaflet-routing-machine";
import "../styles/RouteMap.css";

export default function RouteMap({ 
  startLocation, 
  endLocation, 
  onPinSelect,
  showMapPicker 
}) {
  const mapRef = useRef(null);
  const mapInstanceRef = useRef(null);
  const routeControlRef = useRef(null);
  const markersRef = useRef([]);
  const [mapMode, setMapMode] = useState("route");
  const [pickerLocation, setPickerLocation] = useState(null);
  const [error, setError] = useState(null);

  // Initialize map - FIXED to prevent blank page
  useEffect(() => {
    if (!mapRef.current) return;
    
    try {
      // Only initialize once
      if (!mapInstanceRef.current) {
        const center = [19.0760, 72.8777]; // Default Mumbai center
        
        mapInstanceRef.current = L.map(mapRef.current, {
          zoomControl: true,
          attributionControl: true,
          dragging: true,
          touchZoom: true,
          scrollWheelZoom: true,
        }).setView(center, 12);

        L.tileLayer(
          "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",
          {
            attribution: '&copy; OpenStreetMap contributors',
            maxZoom: 19,
          }
        ).addTo(mapInstanceRef.current);
      }

      const map = mapInstanceRef.current;

      // Only update if we have both locations
      if (!startLocation || !endLocation) {
        return;
      }

      // Validate coordinates
      if (!startLocation.lat || !startLocation.lng || !endLocation.lat || !endLocation.lng) {
        setError("Invalid coordinates");
        return;
      }

      // Clear previous markers
      markersRef.current.forEach(marker => {
        map.removeLayer(marker);
      });
      markersRef.current = [];

      // Clear previous route
      if (routeControlRef.current) {
        try {
          map.removeControl(routeControlRef.current);
          routeControlRef.current = null;
        } catch (e) {
          console.error("Error removing route:", e);
        }
      }

      // Add start marker (green)
      const startMarker = L.circleMarker(
        [startLocation.lat, startLocation.lng],
        {
          radius: 8,
          fillColor: "#22c55e",
          color: "#16a34a",
          weight: 2,
          opacity: 1,
          fillOpacity: 0.8,
        }
      ).addTo(map);
      
      startMarker.bindPopup(`<b>Start:</b> ${startLocation.label}`);
      startMarker.openPopup();
      markersRef.current.push(startMarker);

      // Add end marker (red)
      const endMarker = L.circleMarker(
        [endLocation.lat, endLocation.lng],
        {
          radius: 8,
          fillColor: "#ef4444",
          color: "#dc2626",
          weight: 2,
          opacity: 1,
          fillOpacity: 0.8,
        }
      ).addTo(map);
      
      endMarker.bindPopup(`<b>End:</b> ${endLocation.label}`);
      markersRef.current.push(endMarker);

      // Add routing with error handling
      try {
        const waypoints = [
          L.latLng(startLocation.lat, startLocation.lng),
          L.latLng(endLocation.lat, endLocation.lng),
        ];

        if (window.L?.Routing?.control) {
          routeControlRef.current = L.Routing.control({
            waypoints: waypoints,
            routeWhileDragging: false,
            addWaypoints: false,
            draggableWaypoints: false,
            fitSelectedRoutes: false,
            showAlternatives: false,
            show: false,
          }).addTo(map);
        }
      } catch (routingErr) {
        console.warn("Routing not available:", routingErr);
        // Routing is optional - don't fail if not available
      }

      // Fit bounds
      try {
        const group = new L.FeatureGroup([
          L.latLng(startLocation.lat, startLocation.lng),
          L.latLng(endLocation.lat, endLocation.lng),
        ]);
        map.fitBounds(group.getBounds().pad(0.1));
      } catch (boundsErr) {
        console.error("Error fitting bounds:", boundsErr);
      }

      setError(null);
    } catch (err) {
      console.error("Map initialization error:", err);
      setError("Error loading map");
    }
  }, [startLocation, endLocation]);

  // Handle map picker mode
  useEffect(() => {
    if (!mapRef.current || !showMapPicker || mapMode !== "picker") return;

    const map = mapInstanceRef.current;
    if (!map) return;

    const handleMapClick = (e) => {
      try {
        const lat = e.latlng.lat.toFixed(4);
        const lng = e.latlng.lng.toFixed(4);

        setPickerLocation({
          lat: parseFloat(lat),
          lng: parseFloat(lng),
          label: `${lat}, ${lng}`,
          name: "Custom Location",
        });

        // Clear previous picker marker
        markersRef.current.forEach(marker => {
          if (marker._customPin) {
            map.removeLayer(marker);
          }
        });
        markersRef.current = markersRef.current.filter(m => !m._customPin);

        // Add picker marker
        const pickerMarker = L.circleMarker([e.latlng.lat, e.latlng.lng], {
          radius: 10,
          fillColor: "#3b82f6",
          color: "#1d4ed8",
          weight: 2,
          opacity: 1,
          fillOpacity: 0.8,
        }).addTo(map);

        pickerMarker._customPin = true;
        pickerMarker.bindPopup(
          `<b>Selected:</b><br>${lat}, ${lng}`
        );
        pickerMarker.openPopup();
        markersRef.current.push(pickerMarker);
      } catch (err) {
        console.error("Error handling map click:", err);
      }
    };

    map.on("click", handleMapClick);
    return () => {
      try {
        map.off("click", handleMapClick);
      } catch (e) {
        console.error("Error removing click handler:", e);
      }
    };
  }, [showMapPicker, mapMode]);

  const handleConfirmPin = () => {
    try {
      if (pickerLocation && onPinSelect) {
        onPinSelect(pickerLocation);
        setMapMode("route");
        setPickerLocation(null);
      }
    } catch (err) {
      console.error("Error confirming pin:", err);
      setError("Error selecting location");
    }
  };

  const handleCancelPin = () => {
    setMapMode("route");
    setPickerLocation(null);
  };

  if (error) {
    return (
      <div className="route-map-error">
        <p>⚠️ {error}</p>
      </div>
    );
  }

  if (!startLocation || !endLocation) {
    return (
      <div className="route-map-placeholder">
        <div className="placeholder-content">
          <p>📍 Select both locations to view route</p>
        </div>
      </div>
    );
  }

  return (
    <div className="route-map-container">
      {/* Header with info */}
      <div className="map-header">
        <div className="route-info">
          <div className="route-point start">
            <span className="dot">●</span>
            <span className="text">
              <strong>From:</strong> {startLocation.name}
            </span>
          </div>
          <div className="route-arrow">→</div>
          <div className="route-point end">
            <span className="dot">●</span>
            <span className="text">
              <strong>To:</strong> {endLocation.name}
            </span>
          </div>
        </div>

        <div className="map-controls">
          {mapMode === "route" && showMapPicker && (
            <button
              type="button"
              className="btn-pin-place"
              onClick={() => setMapMode("picker")}
              title="Place pin manually on map"
            >
              📍 Place Pin
            </button>
          )}

          {mapMode === "picker" && (
            <div className="picker-buttons">
              <button
                type="button"
                className="btn-confirm"
                onClick={handleConfirmPin}
                disabled={!pickerLocation}
              >
                ✓ Confirm
              </button>
              <button
                type="button"
                className="btn-cancel"
                onClick={handleCancelPin}
              >
                ✕ Cancel
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Mode indicator */}
      {mapMode === "picker" && (
        <div className="map-mode-indicator">
          <p>👆 Click on map to place pin - {pickerLocation ? "Ready to confirm" : "Select location"}</p>
        </div>
      )}

      {/* Map container */}
      <div className="route-map" ref={mapRef}></div>

      {/* Footer info */}
      <div className="map-footer">
        <p className="map-hint">
          {mapMode === "picker"
            ? "Click anywhere on the map to place a pin for your location"
            : "🗺️ Interactive route map between your locations"}
        </p>
      </div>
    </div>
  );
}