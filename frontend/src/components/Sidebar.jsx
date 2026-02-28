import { useNavigate } from "react-router-dom";

export default function Sidebar() {
  const navigate = useNavigate();

  return (
    <div style={{
      width: "250px",
      background: "#1e3a8a",
      color: "white",
      padding: "30px",
      minHeight: "100vh"
    }}>
      <h2>CIVICSETU</h2>

      <p style={item} onClick={() => navigate("/dashboard")}>Dashboard</p>
<p style={item} onClick={() => navigate("/submit")}>Submit Complaint</p>
<p style={item} onClick={() => navigate("/analytics")}>Analytics</p>
<p style={item} onClick={() => navigate("/heatmap")}>Heatmap</p>
<p style={item} onClick={() => navigate("/leaderboard")}>Leaderboard</p>
    </div>
  );
}

const item = {
  margin: "15px 0",
  cursor: "pointer"
};