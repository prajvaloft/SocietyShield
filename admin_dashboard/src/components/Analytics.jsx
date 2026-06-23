import { useEffect, useState } from "react";

import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";

function Analytics() {
  const [hotspots, setHotspots] = useState([]);

  useEffect(() => {
    fetch("http://127.0.0.1:8000/analytics/hotspots")
      .then((res) => res.json())
      .then((data) => setHotspots(data))
      .catch((err) => console.error(err));
  }, []);

  return (
    <div
      style={{
        marginTop: "30px",
      }}
    >
      <div
        style={{
          background: "white",
          padding: "20px",
          borderRadius: "16px",
          boxShadow: "0 4px 15px rgba(0,0,0,0.08)",
          marginBottom: "30px",
        }}
      >
        <h2>Crime Hotspots Analytics</h2>
        <h3 style={{ marginTop: "30px" }}>Top Hotspots</h3>

        <table
          style={{
            width: "100%",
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
            {hotspots.map((spot) => (
              <tr key={spot.location}>
                <td>{spot.location}</td>
                <td>{spot.count}</td>
                <td>{spot.severity}</td>
              </tr>
            ))}
          </tbody>
        </table>

        <ResponsiveContainer width="100%" height={350}>
          <BarChart data={hotspots}>
            <CartesianGrid strokeDasharray="3 3" />

            <XAxis dataKey="location" />

            <YAxis />

            <Tooltip />

            <Bar dataKey="count" fill="#2563eb" radius={[8, 8, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
      <div
        style={{
          background: "white",
          padding: "20px",
          borderRadius: "16px",
          boxShadow: "0 4px 15px rgba(0,0,0,0.08)",
        }}
      >
        <h2>Severity Distribution</h2>

        <ResponsiveContainer width="100%" height={350}></ResponsiveContainer>
      </div>
    </div>
  );
}

export default Analytics;
