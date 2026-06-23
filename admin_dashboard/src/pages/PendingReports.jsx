import { useEffect, useState } from "react";

import { getPendingReports, verifyReport, rejectReport } from "../services/api";

function PendingReports() {
  const [reports, setReports] = useState([]);

  async function loadReports() {
    try {
      const data = await getPendingReports();

      console.log("Pending Reports:", data);

      setReports(data);
    } catch (error) {
      console.error(error);
      setReports([]);
    }
  }

  useEffect(() => {
    loadReports();
  }, []);
  async function handleVerify(id) {
    await verifyReport(id);
    loadReports();
  }

  async function handleReject(id) {
    await rejectReport(id);
    loadReports();
  }

  return (
    <div>
      {" "}
      <h1>Pending Reports</h1>
      {reports.length === 0 ? (
        <p>No pending reports.</p>
      ) : (
        <table
          style={{
            width: "100%",
            borderCollapse: "collapse",
            marginTop: "20px",
          }}
        >
          <thead>
            <tr>
              <th>ID</th>
              <th>Title</th>
              <th>Location</th>
              <th>Severity</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {reports.map((report) => (
              <tr key={report.id}>
                <td>{report.id}</td>
                <td>{report.title}</td>
                <td>{report.location}</td>
                <td>{report.severity}</td>

                <td>
                  <button onClick={() => handleVerify(report.id)}>
                    Verify
                  </button>

                  <button
                    onClick={() => handleReject(report.id)}
                    style={{
                      marginLeft: "10px",
                    }}
                  >
                    Reject
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default PendingReports;
