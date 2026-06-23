import { useEffect, useState } from "react";
import { getAlerts } from "../services/api";

import StatsCard from "../components/StatsCard";
import Analytics from "../components/Analytics";
import {
  FaChartBar,
  FaCheckCircle,
  FaHourglassHalf,
  FaExclamationTriangle,
} from "react-icons/fa";

function Dashboard() {
  const [alerts, setAlerts] = useState([]);

  useEffect(() => {
    async function loadData() {
      try {
        const data = await getAlerts();
        setAlerts(data);
      } catch (error) {
        console.error(error);
      }
    }

    loadData();
  }, []);

  const totalReports = alerts.length;

  const verifiedReports = alerts.filter(
    (report) => report.status === "verified",
  ).length;

  const pendingReports = alerts.filter(
    (report) => report.status === "pending",
  ).length;

  const criticalReports = alerts.filter(
    (report) => report.severity === "critical",
  ).length;

  return (
    <div>
      <h1>Dashboard</h1>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
          gap: "20px",
          marginTop: "30px",
        }}
      >
        <StatsCard
          title="Total Reports"
          value={totalReports}
          color="#2563eb"
          icon={<FaChartBar />}
        />

        <StatsCard
          title="Verified"
          value={verifiedReports}
          color="#22c55e"
          icon={<FaCheckCircle />}
        />

        <StatsCard
          title="Pending"
          value={pendingReports}
          color="#f59e0b"
          icon={<FaHourglassHalf />}
        />

        <StatsCard
          title="Critical"
          value={criticalReports}
          color="#ef4444"
          icon={<FaExclamationTriangle />}
        />
      </div>
      <Analytics />
    </div>
  );
}

export default Dashboard;
