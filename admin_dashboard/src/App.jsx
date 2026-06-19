import { useEffect, useState } from "react";
import {
  getAlerts,
  getPendingReports,
  verifyReport,
  rejectReport,
} from "./services/api";
import MapView from "./components/MapView";
function App() {
  const [alerts, setAlerts] = useState([]);
  const [pendingReports, setPendingReports] = useState([]);
  const [verifiedCount, setVerifiedCount] = useState(0);
  const [pendingCount, setPendingCount] = useState(0);
  useEffect(() => {
    loadData();
  }, []);

  async function loadData() {
    const alertsData = await getAlerts();
    const pendingData = await getPendingReports();

    setAlerts(alertsData);
    setPendingReports(pendingData);
    setVerifiedCount(alertsData.length);
    setPendingCount(pendingData.length);
  }

  async function handleVerify(reportId) {
    await verifyReport(reportId);
    await loadData();
  }

  async function handleReject(reportId) {
    await rejectReport(reportId);
    await loadData();
  }

  return (
    <div style={{ padding: "20px" }}>
      <h1>Society Shield Admin Dashboard</h1>
      <div
  style={{
    display: "flex",
    gap: "20px",
    marginTop: "20px",
    marginBottom: "20px",
  }}
>
  <div
     style={{
    border: "1px solid #ddd",
    borderRadius: "12px",
    padding: "20px",
    minWidth: "180px",
    textAlign: "center",
    boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
    backgroundColor: "white",
  }}
>
  <h3>Verified</h3>

  <p
    style={{
      fontSize: "32px",
      fontWeight: "bold",
      margin: "10px 0 0 0",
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
    boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
    backgroundColor: "white",
  }}
>
  <h3>Pending</h3>

  <p
    style={{
      fontSize: "32px",
      fontWeight: "bold",
      margin: "10px 0 0 0",
    }}
  >
    {pendingCount}
  </p>
  </div>
</div>

<hr />

      
      <hr />

<h2>Crime Map</h2>

<MapView alerts={alerts}  />

<hr />
      <h2>Verified Alerts</h2>

      {alerts.map((alert) => (
        <div
          key={alert.id}
          style={{
            border: "1px solid green",
            padding: "10px",
            marginBottom: "10px",
          }}
        >
          <h3>{alert.title}</h3>
          <p>{alert.description}</p>
          <p>{alert.location}</p>
          <p>Status: {alert.status}</p>
        </div>
      ))}

      <hr />

      <h2>Pending Reports</h2>

      {pendingReports.map((report) => (
        <div
          key={report.id}
          style={{
            border: "1px solid orange",
            padding: "10px",
            marginBottom: "10px",
          }}
        >
          <h3>{report.title}</h3>
          <p>{report.description}</p>
          <p>{report.location}</p>
          <p>Status: {report.status}</p>

          <div style={{ marginTop: "10px" }}>
            <button
              onClick={() => handleVerify(report.id)}
              style={{
                marginRight: "10px",
                padding: "8px 12px",
                cursor: "pointer",
              }}
            >
              Verify
            </button>

            <button
              onClick={() => handleReject(report.id)}
              style={{
                padding: "8px 12px",
                cursor: "pointer",
              }}
            >
              Reject
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}

export default App;