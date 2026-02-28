import { useState } from "react";

export default function Login() {
  const [role, setRole] = useState("citizen");

const handleLogin = async () => {
  const res = await fetch("http://localhost:5001/login", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ role })
  });

  const data = await res.json();

  localStorage.setItem("token", data.token);
  localStorage.setItem("role", data.role);

  window.location.href = "/dashboard";
};

  return (
    <div style={container}>
      <h1>CIVICSETU</h1>
      <p>Smart Governance Portal</p>

      <select
        value={role}
        onChange={(e) => setRole(e.target.value)}
        style={select}
      >
        <option value="citizen">Citizen</option>
        <option value="officer">Officer</option>
        <option value="admin">Admin</option>
      </select>

      <button style={btn} onClick={handleLogin}>
        Login as {role}
      </button>
    </div>
  );
}

const container = {
  height: "100vh",
  display: "flex",
  flexDirection: "column",
  justifyContent: "center",
  alignItems: "center",
  background: "linear-gradient(135deg,#0f172a,#1e3a8a)",
  color: "white"
};

const btn = {
  padding: "12px 24px",
  marginTop: "20px",
  background: "#ff9933",
  border: "none",
  borderRadius: "6px",
  cursor: "pointer"
};

const select = {
  padding: "8px",
  marginTop: "20px"
};