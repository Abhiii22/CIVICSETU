import { useEffect, useState } from "react";

export default function KPICard({ title, value, color }) {
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    let start = 0;
    const interval = setInterval(() => {
      start += 1;
      if (start >= value) {
        start = value;
        clearInterval(interval);
      }
      setDisplayValue(start);
    }, 30);
  }, [value]);

  return (
    <div style={{
      background: "white",
      padding: "25px",
      borderRadius: "14px",
      width: "240px",
      boxShadow: "0 15px 35px rgba(0,0,0,0.07)",
      borderLeft: `6px solid ${color}`,
      transition: "transform 0.3s"
    }}>
      <h4 style={{ color: "#64748b" }}>{title}</h4>
      <h2 style={{ color: "#1e3a8a" }}>{displayValue}</h2>
    </div>
  );
}