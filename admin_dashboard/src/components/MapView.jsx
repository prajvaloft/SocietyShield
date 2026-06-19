import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
} from "react-leaflet";

import "leaflet/dist/leaflet.css";

function MapView({ alerts }) {
  return (
    <MapContainer
      center={[17.3850, 78.4867]}
      zoom={11}
      style={{
        height: "400px",
        width: "100%",
        marginTop: "20px",
      }}
    >
      <TileLayer
        attribution="&copy; OpenStreetMap contributors"
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />

      {alerts.map((alert) => {
        if (!alert.latitude || !alert.longitude) {
          return null;
        }

        return (
          <Marker
            key={alert.id}
            position={[
              parseFloat(alert.latitude),
              parseFloat(alert.longitude),
            ]}
          >
            <Popup>
              <strong>{alert.title}</strong>
              <br />
              {alert.location}
            </Popup>
          </Marker>
        );
      })}
    </MapContainer>
  );
}

export default MapView;