import { MapContainer, TileLayer, useMap } from "react-leaflet";
import L from "leaflet";
import "leaflet-routing-machine";
import { useEffect } from "react";

function Routing({ start, end }) {
  const map = useMap();

  useEffect(() => {
    if (!start || !end) return;

    const routingControl = L.Routing.control({
      waypoints: [
        L.latLng(start.lat, start.lng),
        L.latLng(end.lat, end.lng)
      ],
      routeWhileDragging: false,
      showAlternatives: false,
      addWaypoints: false
    }).addTo(map);

    return () => map.removeControl(routingControl);
  }, [start, end, map]);

  return null;
}

export default function Map({ start, end }) {
  return (
    <MapContainer
      center={[15.4909, 73.8278]}
      zoom={12}
      style={{ height: "350px", width: "100%", borderRadius: "12px" }}
    >
      <TileLayer
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      {start && end && <Routing start={start} end={end} />}
    </MapContainer>
  );
}
