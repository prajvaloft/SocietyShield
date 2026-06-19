const API_URL = "http://127.0.0.1:8000";

export async function getAlerts() {
  const response = await fetch(`${API_URL}/alerts`);
  return response.json();
}

export async function getPendingReports() {
  const response = await fetch(
    `${API_URL}/admin/pending-reports`
  );
  return response.json();
}

export async function verifyReport(reportId) {
  const response = await fetch(
    `${API_URL}/admin/verify-report/${reportId}`,
    {
      method: "POST",
    }
  );

  return response.json();
}

export async function rejectReport(reportId) {
  const response = await fetch(
    `${API_URL}/admin/reject-report/${reportId}`,
    {
      method: "POST",
    }
  );

  return response.json();
}