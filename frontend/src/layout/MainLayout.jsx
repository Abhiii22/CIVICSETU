import { useState } from "react";
import { Link } from "react-router-dom";

export default function MainLayout({ children }) {
  const [dark, setDark] = useState(false);

  return (
    <div style={{
      display: "flex",
      minHeight: "100vh",
      background: dark
        ? "linear-gradient(135deg,#0f172a,#1e293b)"
        : "linear-gradient(135deg,#e0f2fe,#f8fafc)",
      color: dark ? "white" : "black"
    }}>

      <div style={{
        width: "240px",
        backdropFilter: "blur(12px)",
        background: "rgba(30,58,138,0.9)",
        color: "white",
        padding: "25px"
      }}>
        <h2 style={{ marginBottom: "30px" }}>CIVICSETU</h2>

        <Link to="/dashboard" style={link}>Dashboard</Link>
        <Link to="/submit" style={link}>Submit</Link>
        <Link to="/analytics" style={link}>Analytics</Link>
        <Link to="/heatmap" style={link}>Heatmap</Link>
        <Link to="/leaderboard" style={link}>Leaderboard</Link>

        <br/><br/>
        <button onClick={() => setDark(!dark)} style={toggle}>
          {dark ? "Light Mode" : "Dark Mode"}
        </button>
      </div>

      <div style={{
        flex: 1,
        padding: "40px"
      }}>
        {children}
      </div>
    </div>
  );
}

const link = {
  display: "block",
  margin: "15px 0",
  color: "white",
  textDecoration: "none",
  fontWeight: "500"
};

const toggle = {
  padding: "8px",
  borderRadius: "6px",
  border: "none",
  cursor: "pointer"
};