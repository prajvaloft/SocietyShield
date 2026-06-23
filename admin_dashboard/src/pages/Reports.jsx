import { useEffect, useState } from "react";
import { getReports } from "../services/api";

function Reports() {
  const [reports, setReports] = useState([]);
  const [search, setSearch] = useState("");
  const [selectedReport, setSelectedReport] = useState(null);
  useEffect(() => {
    async function loadReports() {
      try {
        const data = await getReports();
        setReports(data);
      } catch (error) {
        console.error(error);
      }
    }

    loadReports();
  }, []);
  const filteredReports = reports.filter(
    (report) =>
      report.title.toLowerCase().includes(search.toLowerCase()) ||
      report.location.toLowerCase().includes(search.toLowerCase()),
  );

  return (
    <div>
      <h1>Reports</h1>
      <input
        type="text"
        placeholder="Search reports..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={{
          width: "100%",
          padding: "12px",
          marginBottom: "20px",
          borderRadius: "10px",
          border: "1px solid #ddd",
          fontSize: "16px",
        }}
      />

      <table
        style={{
          width: "100%",
          borderCollapse: "collapse",
          background: "white",
          marginTop: "20px",
        }}
      >
        <thead>
          <tr>
            <th style={cell}>ID</th>
            <th style={cell}>Title</th>
            <th style={cell}>Location</th>
            <th style={cell}>Severity</th>
            <th style={cell}>Status</th>
            <th style={cell}>Action</th>
          </tr>
        </thead>

        <tbody>
          {filteredReports.map((report) => (
            <tr key={report.id}>
              <td style={cell}>{report.id}</td>
              <td style={cell}>{report.title}</td>
              <td style={cell}>{report.location}</td>
              <td style={cell}>{report.status}</td>
              <td style={cell}>
                <button
                  onClick={() => setSelectedReport(report)}
                  style={{
                    background: "#2563eb",
                    color: "white",
                    border: "none",
                    padding: "8px 12px",
                    borderRadius: "8px",
                    cursor: "pointer",
                  }}
                >
                  View
                </button>
              </td>
              <td style={cell}>
                <span
                  style={{
                    padding: "6px 12px",
                    borderRadius: "20px",
                    color: "white",
                    backgroundColor:
                      report.severity === "critical"
                        ? "#ef4444"
                        : report.severity === "medium"
                          ? "#f59e0b"
                          : "#22c55e",
                  }}
                >
                  {report.severity}
                </span>
              </td>
              <td style={cell}>
                <span
                  style={{
                    padding: "6px 12px",
                    borderRadius: "20px",
                    color: "white",
                    backgroundColor:
                      report.status === "verified" ? "#22c55e" : "#f59e0b",
                  }}
                >
                  {report.status}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      {selectedReport && (
        <div
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            background: "rgba(0,0,0,0.5)",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            zIndex: 1000,
          }}
        >
          <div
            style={{
              background: "white",
              padding: "25px",
              borderRadius: "16px",
              width: "500px",
            }}
          >
            <h2>{selectedReport.title}</h2>

            <p>
              <strong>Location:</strong> {selectedReport.location}
            </p>

            <p>
              <strong>Description:</strong> {selectedReport.description}
            </p>

            <p>
              <strong>Severity:</strong> {selectedReport.severity}
            </p>

            <p>
              <strong>Status:</strong> {selectedReport.status}
            </p>

            <p>
              <strong>Date:</strong>{" "}
              {new Date(selectedReport.created_at).toLocaleString()}
            </p>

            <button
              onClick={() => setSelectedReport(null)}
              style={{
                marginTop: "15px",
                background: "#ef4444",
                color: "white",
                border: "none",
                padding: "10px 15px",
                borderRadius: "8px",
                cursor: "pointer",
              }}
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

const cell = {
  border: "1px solid #ddd",
  padding: "12px",
  textAlign: "left",
};

export default Reports;
