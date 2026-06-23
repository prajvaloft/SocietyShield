import { useEffect, useState } from "react";
import {
  getAlerts,
  getPendingReports,
  verifyReport,
  rejectReport,
} from "./services/api";

import MapView from "./components/MapView";
import Login from "./pages/Login";
import Analytics from "./components/Analytics";

function App() {
  const [alerts, setAlerts] = useState([]);
  const [pendingReports, setPendingReports] = useState([]);
  const [verifiedCount, setVerifiedCount] = useState(0);
  const [pendingCount, setPendingCount] = useState(0);

  const token = localStorage.getItem("token");

  useEffect(() => {
    if (!token) return;

    loadData();

    const socket = new WebSocket(
      "ws://127.0.0.1:8000/ws"
    );

    socket.onmessage = (event) => {
      console.log(
        "Realtime Update:",
        event.data
      );

      loadData();
    };

    socket.onerror = (error) => {
      console.log("WebSocket Error:", error);
    };

    return () => {
      socket.close();
    };
  }, [token]);

  async function loadData() {
    try {
      const alertsData = await getAlerts();
      const pendingData = await getPendingReports();

      setAlerts(
        Array.isArray(alertsData)
          ? alertsData
          : []
      );

      setPendingReports(
        Array.isArray(pendingData)
          ? pendingData
          : []
      );

      setVerifiedCount(
        Array.isArray(alertsData)
          ? alertsData.length
          : 0
      );

      setPendingCount(
        Array.isArray(pendingData)
          ? pendingData.length
          : 0
      );
    } catch (error) {
      console.error(error);

      setAlerts([]);
      setPendingReports([]);
      setVerifiedCount(0);
      setPendingCount(0);
    }
  }

  async function handleVerify(reportId) {
    await verifyReport(reportId);
    await loadData();
  }

  async function handleReject(reportId) {
    await rejectReport(reportId);
    await loadData();
  }

  function getSeverityColor(severity) {
    switch (severity?.toLowerCase()) {
      case "critical":
        return "red";

      case "high":
        return "orange";

      case "medium":
        return "#d4a017";

      default:
        return "green";
    }
  }

  if (!token) {
    return <Login />;
  }

  return (
    <div style={{ padding: "20px" }}>
      <h1
        style={{
          textAlign: "center",
          marginBottom: "30px",
        }}
      >
        Society Shield Admin Dashboard
      </h1>

      <div
        style={{
          display: "flex",
          gap: "20px",
          marginBottom: "30px",
        }}
      >
        <div
          style={{
            border: "1px solid #ddd",
            borderRadius: "12px",
            padding: "20px",
            minWidth: "180px",
            textAlign: "center",
            boxShadow:
              "0 4px 10px rgba(0,0,0,0.1)",
            backgroundColor: "white",
          }}
        >
          <h3>Verified</h3>

          <p
            style={{
              fontSize: "32px",
              fontWeight: "bold",
            }}
          >
            {verifiedCount}
          </p>
        </div>

        <div
          style={{
            border: "1px solid #ddd",
            borderRadius: "12px",
            padding: "20px",
            minWidth: "180px",
            textAlign: "center",
            boxShadow:
              "0 4px 10px rgba(0,0,0,0.1)",
            backgroundColor: "white",
          }}
        >
          <h3>Pending</h3>

          <p
            style={{
              fontSize: "32px",
              fontWeight: "bold",
            }}
          >
            {pendingCount}
          </p>
        </div>
      </div>

      <hr />

      <h2 style={{ textAlign: "center" }}>
        Crime Map
      </h2>

      <MapView alerts={alerts} />

      <Analytics />

      <hr />

      <h2 style={{ textAlign: "center" }}>
        Verified Alerts
      </h2>

      {alerts.length === 0 ? (
        <p>No verified alerts found.</p>
      ) : (
        alerts.map((alert) => (
          <div
            key={alert.id}
            style={{
              border: "1px solid green",
              borderRadius: "10px",
              padding: "15px",
              marginBottom: "15px",
              backgroundColor: "#f8fff8",
            }}
          >
            <h3>{alert.title}</h3>

            <p>{alert.description}</p>

            <p>
              <strong>Location:</strong>{" "}
              {alert.location}
            </p>

            <p>
              <strong>Status:</strong>{" "}
              {alert.status}
            </p>

            <p>
              <strong>Severity:</strong>

              <span
                style={{
                  marginLeft: "8px",
                  fontWeight: "bold",
                  color: getSeverityColor(
                    alert.severity
                  ),
                }}
              >
                {alert.severity
                  ?.toUpperCase() || "LOW"}
              </span>
            </p>
          </div>
        ))
      )}

      <hr />

      <h2 style={{ textAlign: "center" }}>
        Pending Reports
      </h2>

      {pendingReports.length === 0 ? (
        <p>No pending reports.</p>
      ) : (
        pendingReports.map((report) => (
          <div
            key={report.id}
            style={{
              border: "1px solid orange",
              borderRadius: "10px",
              padding: "15px",
              marginBottom: "15px",
              backgroundColor: "#fffaf0",
            }}
          >
            <h3>{report.title}</h3>

            <p>{report.description}</p>

            <p>
              <strong>Location:</strong>{" "}
              {report.location}
            </p>

            <p>
              <strong>Status:</strong>{" "}
              {report.status}
            </p>

            <p>
              <strong>Severity:</strong>

              <span
                style={{
                  marginLeft: "8px",
                  fontWeight: "bold",
                  color: getSeverityColor(
                    report.severity
                  ),
                }}
              >
                {report.severity
                  ?.toUpperCase() || "LOW"}
              </span>
            </p>

            <div
              style={{
                marginTop: "10px",
              }}
            >
              <button
                onClick={() =>
                  handleVerify(report.id)
                }
                style={{
                  marginRight: "10px",
                  padding: "8px 12px",
                  cursor: "pointer",
                }}
              >
                Verify
              </button>

              <button
                onClick={() =>
                  handleReject(report.id)
                }
                style={{
                  padding: "8px 12px",
                  cursor: "pointer",
                }}
              >
                Reject
              </button>
            </div>
          </div>
        ))
      )}
    </div>
  );
}

export default App;