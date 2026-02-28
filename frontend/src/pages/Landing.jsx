import { Link } from "react-router-dom";

export default function Landing() {
  return (
    <div style={container}>
      <h1 style={title}>CIVICSETU</h1>
      <p style={subtitle}>
        AI Powered Smart Governance Platform
      </p>

      <Link to="/login">
        <button style={button}>Citizen Login</button>
      </Link>
    </div>
  );
}

const container = {
  height: "100vh",
  display: "flex",
  flexDirection: "column",
  justifyContent: "center",
  alignItems: "center",
  background: "linear-gradient(135deg,#0B1F3A,#1E3A8A)",
  color: "white"
};

const title = {
  fontSize: "3rem",
  marginBottom: "10px"
};

const subtitle = {
  marginBottom: "20px"
};

const button = {
  padding: "12px 30px",
  background: "#FF9933",
  border: "none",
  borderRadius: "6px",
  fontWeight: "bold",
  cursor: "pointer"
};