import { useEffect, useState } from "react";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import socket from "../services/socket";

const redIcon = new L.Icon({
  iconUrl:
    "https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-red.png",
  shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
  iconSize: [25, 41],
  iconAnchor: [12, 41],
});

const orangeIcon = new L.Icon({
  iconUrl:
    "https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-orange.png",
  shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
  iconSize: [25, 41],
  iconAnchor: [12, 41],
});

const yellowIcon = new L.Icon({
  iconUrl:
    "https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-yellow.png",
  shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
  iconSize: [25, 41],
  iconAnchor: [12, 41],
});

const greenIcon = new L.Icon({
  iconUrl:
    "https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-green.png",
  shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
  iconSize: [25, 41],
  iconAnchor: [12, 41],
});

function CrimeMap() {
  const [alerts, setAlerts] = useState([]);

  function getSeverityIcon(severity) {
    if (severity === "critical") return redIcon;
    if (severity === "high") return orangeIcon;
    if (severity === "medium") return yellowIcon;
    return greenIcon;
  }

  async function loadAlerts() {
    try {
      const res = await fetch("http://127.0.0.1:8000/alerts");
      const data = await res.json();

      setAlerts(data);
    } catch (err) {
      console.error(err);
    }
  }

  useEffect(() => {
    loadAlerts();
  }, []);

  useEffect(() => {
    socket.onmessage = (event) => {
      if (
        event.data === "report_verified" ||
        event.data === "report_rejected"
      ) {
        loadAlerts();
      }
    };

    return () => {
      socket.onmessage = null;
    };
  }, []);

  return (
    <div>
      <h1>Crime Map</h1>

      <p>Total Alerts: {alerts.length}</p>

      <div
        style={{
          height: "600px",
          borderRadius: "16px",
          overflow: "hidden",
          boxShadow: "0 4px 15px rgba(0,0,0,0.08)",
        }}
      >
        <MapContainer
          center={[17.4569, 78.3985]}
          zoom={10}
          style={{
            height: "100%",
            width: "100%",
          }}
        >
          <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />

          {alerts.map((alert) => {
            const lat = parseFloat(alert.latitude);
            const lng = parseFloat(alert.longitude);

            if (
              isNaN(lat) ||
              isNaN(lng) ||
              lat < -90 ||
              lat > 90 ||
              lng < -180 ||
              lng > 180
            ) {
              return null;
            }

            return (
              <Marker
                key={alert.id}
                position={[lat, lng]}
                icon={getSeverityIcon(alert.severity)}
              >
                <Popup>
                  <strong>{alert.title}</strong>
                  <br />
                  {alert.location}
                  <br />
                  Severity: {alert.severity}
                  <br />
                  Status: {alert.status}
                </Popup>
              </Marker>
            );
          })}
        </MapContainer>
      </div>
    </div>
  );
}

export default CrimeMap;
