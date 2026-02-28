export default function Topbar() {
  return (
    <div style={{
      background: "white",
      padding: "15px 30px",
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      boxShadow: "0 5px 15px rgba(0,0,0,0.05)"
    }}>
      <h3>Smart Governance Control Center</h3>

      <button
        style={{
          background: "#ef4444",
          border: "none",
          color: "white",
          padding: "8px 16px",
          borderRadius: "6px",
          cursor: "pointer"
        }}
        onClick={() => {
          localStorage.clear();
          window.location.href = "/";
        }}
      >
        Logout
      </button>
    </div>
  );
}