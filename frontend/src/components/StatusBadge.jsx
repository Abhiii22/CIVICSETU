export default function StatusBadge({ status }) {
  const color =
    status === "Resolved"
      ? "#16a34a"
      : status === "Pending"
      ? "#f59e0b"
      : "#0ea5e9";

  return (
    <span style={{
      padding: "6px 14px",
      borderRadius: "20px",
      background: color,
      color: "white",
      fontSize: "12px"
    }}>
      {status}
    </span>
  );
}