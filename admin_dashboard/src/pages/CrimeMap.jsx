import { useEffect, useState } from "react";

import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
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
  useEffect(() => {
    fetch("http://127.0.0.1:8000/alerts")
      .then((res) => res.json())
      .then((data) => setAlerts(data))
      .catch((err) => console.error(err));
  }, []);
  alerts.forEach((alert) => {
    console.log(alert.id, alert.location, alert.latitude, alert.longitude);
  });
  return (
    <div>
      {" "}
      <h1>Crime Map</h1>
      <div
        style={{
          height: "600px",
          borderRadius: "16px",
          overflow: "hidden",
          boxShadow: "0 4px 15px rgba(0,0,0,0.08)",
        }}
      >
        <MapContainer
          center={[17.4401, 78.3489]}
          zoom={11}
          style={{
            height: "100%",
            width: "100%",
          }}
        >
          <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />

          {alerts
            .filter((alert) => {
              const lat = Number(alert.latitude);
              const lng = Number(alert.longitude);

              return !isNaN(lat) && !isNaN(lng) && lat !== 0 && lng !== 0;
            })
            .map((alert) => (
              <Marker
                key={alert.id}
                position={[Number(alert.latitude), Number(alert.longitude)]}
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
            ))}
        </MapContainer>
      </div>
    </div>
  );
}

export default CrimeMap;
