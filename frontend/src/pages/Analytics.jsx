import { useEffect, useState } from "react";
import { MapContainer, TileLayer, CircleMarker } from "react-leaflet";
import "leaflet/dist/leaflet.css";

export default function Analytics() {
  const [complaints, setComplaints] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5002/")
      .then(res => res.json())
      .then(data => setComplaints(data));
  }, []);

  return (
    <MapContainer
      center={[19.076, 72.8777]}
      zoom={12}
      style={{ height: "100vh" }}
    >
      <TileLayer
        attribution="OpenStreetMap"
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />

      {complaints.map(c => (
        <CircleMarker
          key={c.id}
          center={[c.latitude, c.longitude]}
          radius={10}
          pathOptions={{
            color:
              c.sentiment === "Negative"
                ? "red"
                : c.sentiment === "Positive"
                ? "green"
                : "orange"
          }}
        />
      ))}
    </MapContainer>
  );
}