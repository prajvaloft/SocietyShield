import { Link } from "react-router-dom";

function Sidebar() {
  return (
    <div
      style={{
        width: "250px",
        minHeight: "100vh",
        backgroundColor: "#1e293b",
        color: "white",
        padding: "20px",
        boxSizing: "border-box",
      }}
    >
      <h2
        style={{
          textAlign: "center",
          marginBottom: "20px",
        }}
      >
        🛡 Society Shield{" "}
      </h2>

      <hr />

      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "18px",
          marginTop: "20px",
        }}
      >
        <Link
          to="/dashboard"
          style={{ color: "white", textDecoration: "none" }}
        >
          🏠 Dashboard
        </Link>

        <Link to="/reports" style={{ color: "white", textDecoration: "none" }}>
          🚨 Reports
        </Link>

        <Link to="/pending" style={{ color: "white", textDecoration: "none" }}>
          ⏳ Pending Reports
        </Link>

        <Link to="/map" style={{ color: "white", textDecoration: "none" }}>
          🗺 Crime Map
        </Link>

        <Link to="/hotspots" style={{ color: "white", textDecoration: "none" }}>
          🔥 Hotspots
        </Link>

        <Link to="/settings" style={{ color: "white", textDecoration: "none" }}>
          ⚙ Settings
        </Link>
      </div>
    </div>
  );
}

export default Sidebar;
