function StatsCard({
  title,
  value,
  color,
  icon,
}) {
  return (
    <div
      style={{
        background: "white",
        borderRadius: "16px",
        padding: "20px",
        boxShadow:
          "0 4px 15px rgba(0,0,0,0.08)",
        minWidth: "220px",
        flex: 1,
      }}
    >
      <div
        style={{
          fontSize: "28px",
        }}
      >
        {icon}
      </div>

      <h3
        style={{
          marginTop: "10px",
          marginBottom: "10px",
          color,
        }}
      >
        {title}
      </h3>

      <h1
        style={{
          margin: 0,
        }}
      >
        {value}
      </h1>
    </div>
  );
}

export default StatsCard;