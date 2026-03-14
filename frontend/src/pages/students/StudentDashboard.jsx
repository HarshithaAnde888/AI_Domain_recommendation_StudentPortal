import SNavbar from "../../components/StudentNavbar";
import "../../styles/dashboard.css";
import { Link } from "react-router-dom";

export default function StudentDashboard() {
  const user = JSON.parse(localStorage.getItem("user"));

  return (
    <>
      <SNavbar />
      <div className="dashboard">
        <h1>Welcome, {user.name}</h1>

        <div className="student-info">
          <p><strong>Program:</strong> {user.program || "N/A"}</p>
          <p><strong>Year:</strong> {user.year || "N/A"}</p>
          <p><strong>Email:</strong> {user.email}</p>

          <p style={{ marginTop: "15px", textAlign: "center" }}>
            <Link to="/ai" style={{ color: "#3b82f6", fontWeight: "bold" }}>
              Chatbot
            </Link>
          </p>

        </div>
      </div>
    </>
  );
}
