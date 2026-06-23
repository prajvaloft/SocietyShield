import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
} from "react-leaflet";

import "leaflet/dist/leaflet.css";
import L from "leaflet";

import markerIcon2x from "leaflet/dist/images/marker-icon-2x.png";
import markerIcon from "leaflet/dist/images/marker-icon.png";
import markerShadow from "leaflet/dist/images/marker-shadow.png";
delete L.Icon.Default.prototype._getIconUrl;

L.Icon.Default.mergeOptions({
  iconRetinaUrl: markerIcon2x,
  iconUrl: markerIcon,
  shadowUrl: markerShadow,
});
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