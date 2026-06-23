import socket from "../services/socket";
import { useEffect, useState } from "react";
import { getHotspots } from "../services/api";

function Hotspots() {
  const [hotspots, setHotspots] = useState([]);
  async function loadHotspots() {
    try {
      const data = await getHotspots();

      setHotspots([...data].sort((a, b) => b.count - a.count));
    } catch (error) {
      console.error(error);
    }
  }
  useEffect(() => {
    loadHotspots();
  }, []);
  useEffect(() => {
    socket.onmessage = (event) => {
      console.log("WS MESSAGE:", event.data);

      if (
        event.data === "report_verified" ||
        event.data === "report_rejected"
      ) {
        loadHotspots();
      }
    };

    return () => {
      socket.onmessage = null;
    };
  }, []);

  return (
    <div>
      <h1>Hotspots</h1>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
          gap: "20px",
          marginTop: "20px",
          marginBottom: "30px",
        }}
      >
        <div
          style={{
            padding: "20px",
            borderRadius: "12px",
            background: "#2563eb",
            color: "white",
          }}
        >
          <h3>Total Hotspots</h3>
          <h2>{hotspots.length}</h2>
        </div>

        <div
          style={{
            padding: "20px",
            borderRadius: "12px",
            background: "#ef4444",
            color: "white",
          }}
        >
          <h3>Critical Areas</h3>
          <h2>
            {hotspots.filter((spot) => spot.severity === "critical").length}
          </h2>
        </div>
      </div>
      <table
        style={{
          width: "100%",
          marginTop: "30px",
          borderCollapse: "collapse",
        }}
      >
        <thead>
          <tr>
            <th>Location</th>
            <th>Reports</th>
            <th>Severity</th>
          </tr>
        </thead>

        <tbody>
          {hotspots.map((spot, index) => (
            <tr key={index}>
              <td>{spot.location}</td>
              <td>{spot.count}</td>
              <td
                style={{
                  color:
                    spot.severity === "critical"
                      ? "red"
                      : spot.severity === "high"
                        ? "orange"
                        : spot.severity === "medium"
                          ? "#ca8a04"
                          : "green",
                  fontWeight: "bold",
                }}
              >
                {spot.severity}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Hotspots;
