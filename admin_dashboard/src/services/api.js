const API_URL = "http://127.0.0.1:8000";
export async function getHotspots() {
  const response = await fetch(`${API_URL}/analytics/hotspots`);

  return response.json();
}
export async function getReports() {
  const response = await fetch(`${API_URL}/alerts`);

  return response.json();
}
function getAuthHeaders() {
  const token = localStorage.getItem("token");

  return {
    "Content-Type": "application/json",
    Authorization: `Bearer ${token}`,
  };
}

export async function getAlerts() {
  const response = await fetch(`${API_URL}/alerts`);
  return response.json();
}

export async function getPendingReports() {
  const response = await fetch(`${API_URL}/admin/pending-reports`, {
    headers: getAuthHeaders(),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.detail || "Failed to fetch pending reports");
  }

  return data;
}

export async function verifyReport(reportId) {
  const response = await fetch(`${API_URL}/admin/verify-report/${reportId}`, {
    method: "POST",
    headers: getAuthHeaders(),
  });

  return response.json();
}

export async function rejectReport(reportId) {
  const response = await fetch(`${API_URL}/admin/reject-report/${reportId}`, {
    method: "POST",
    headers: getAuthHeaders(),
  });

  return response.json();
}
