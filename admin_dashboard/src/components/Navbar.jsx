import { FaBars } from "react-icons/fa";

function Navbar({ toggleSidebar }) {
  return (
    <div
      style={{
        height: "70px",
        backgroundColor: "#ffffff",
        borderBottom: "1px solid #e5e7eb",
        display: "flex",
        alignItems: "center",
        padding: "0 20px",
        justifyContent: "space-between",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "15px",
        }}
      >
        <button
          onClick={toggleSidebar}
          style={{
            border: "none",
            background: "transparent",
            cursor: "pointer",
            fontSize: "20px",
          }}
        >
          <FaBars />
        </button>

        <h2
          style={{
            margin: 0,
          }}
        >
          Society Shield
        </h2>
      </div>

      <div>
        Admin Panel
      </div>
    </div>
  );
}

export default Navbar;