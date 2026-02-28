import { useEffect, useState } from "react";

export default function Dashboard() {
  const [stats, setStats] = useState({
    total: 0,
    resolved: 0,
    pending: 0,
    flagged: 0
  });

  useEffect(() => {
    fetch("http://localhost:5002/stats")
      .then(res => res.json())
      .then(data => setStats(data))
      .catch(err => console.error("Error fetching stats:", err));
  }, []);

  return (
    <div style={layout}>
      <Sidebar />
      <div style={content}>
        <Topbar />

        <h2 style={{ marginBottom: "20px" }}>
          Smart Governance Command Center
        </h2>

        <div style={cardGrid}>
          <StatCard title="Total Complaints" value={stats.total} color="#1e40af" />
          <StatCard title="Resolved" value={stats.resolved} color="#16a34a" />
          <StatCard title="Pending" value={stats.pending} color="#f59e0b" />
          <StatCard title="AI Flagged" value={stats.flagged} color="#dc2626" />
        </div>

        <div style={section}>
          <h3>AI Insights</h3>
          <p>Most complaints are related to road maintenance and water supply.</p>
        </div>

        <div style={section}>
          <h3>Recent Complaints</h3>
          <table style={table}>
            <thead>
              <tr>
                <th>ID</th>
                <th>Title</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>#1021</td>
                <td>Broken Streetlight</td>
                <td style={{ color: "#f59e0b" }}>Pending</td>
              </tr>
              <tr>
                <td>#1022</td>
                <td>Pothole Issue</td>
                <td style={{ color: "#16a34a" }}>Resolved</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

function Sidebar() {
  return (
    <div style={sidebar}>
      <h2>CIVICSETU</h2>
      <a href="/dashboard">Dashboard</a>
      <a href="/submit">Submit</a>
      <a href="/analytics">Analytics</a>
      <a href="/admin">Admin</a>
    </div>
  );
}

function Topbar() {
  return (
    <div style={topbar}>
      <span>Government Monitoring Panel</span>
      <button style={logout}>Logout</button>
    </div>
  );
}

function StatCard({ title, value, color }) {
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    let start = 0;
    const interval = setInterval(() => {
      start += 2;
      if (start >= value) {
        start = value;
        clearInterval(interval);
      }
      setDisplay(start);
    }, 20);
  }, [value]);

  return (
    <div style={{ ...card, borderLeft: `6px solid ${color}` }}>
      <h4>{title}</h4>
      <h2>{display}</h2>
    </div>
  );
}

const layout = {
  display: "flex",
  minHeight: "100vh",
  fontFamily: "Arial"
};

const sidebar = {
  width: "220px",
  background: "#0f172a",
  color: "white",
  padding: "20px",
  display: "flex",
  flexDirection: "column",
  gap: "15px"
};

const topbar = {
  display: "flex",
  justifyContent: "space-between",
  marginBottom: "30px"
};

const logout = {
  background: "#dc2626",
  color: "white",
  border: "none",
  padding: "6px 12px",
  cursor: "pointer"
};

const cardGrid = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
  gap: "20px",
  marginBottom: "30px"
};

const content = {
  flex: 1,
  padding: "30px",
  background: "#0f172a",
  color: "white"
};

const card = {
  background: "#1e293b",
  padding: "20px",
  borderRadius: "8px",
  boxShadow: "0 4px 10px rgba(0,0,0,0.3)"
};

const section = {
  background: "#1e293b",
  padding: "20px",
  borderRadius: "8px",
  marginBottom: "20px"
};
const table = {
  width: "100%",
  borderCollapse: "collapse"
};