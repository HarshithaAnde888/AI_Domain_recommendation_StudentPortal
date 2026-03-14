import Navbar from "../../components/StudentNavbar";
import "../../styles/dashboard.css";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { getAllStudents } from "../../services/adminService";
import {
  getTeacherRequests,
  approveTeacher as approveTeacherAPI,
  rejectTeacher as rejectTeacherAPI
} from "../../services/adminService";

export default function AdminDashboard() {
  const navigate = useNavigate();
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(false);
  const [showStudents, setShowStudents] = useState(false);
  const [showRequests, setShowRequests] = useState(false);

  const [requests, setRequests] = useState([]);
  const loadRequests = async () => {
    if (showRequests) {
    setShowRequests(false);
    return;
  }
  const res = await getTeacherRequests();
  setRequests(res.data);
  setShowRequests(true);
};

const handleApprove = async (id) => {
  await approveTeacherAPI(id);

  setRequests(prev =>
    prev.map(r =>
      r._id === id ? { ...r, status: "approved" } : r
    )
  );
};

const handleReject = async (id) => {
  await rejectTeacherAPI(id);

  setRequests(prev =>
    prev.map(r =>
      r._id === id ? { ...r, status: "rejected" } : r
    )
  );
};

  const handleViewStudents = async () => {
    setShowStudents(!showStudents);

    if (!showStudents) {
      setLoading(true);
      try {
        const res = await getAllStudents();
        setStudents(res.data);
      } catch (err) {
        console.error(err);
        alert("Failed to fetch students");
      } finally {
        setLoading(false);
      }
    }
  };

  return (
    <>
      <Navbar />
      <div className="dashboard">
        <h1>Admin Dashboard</h1>

        <div className="cards">
          <div
            className="card"
            onClick={() => navigate("/admin/add-domain")}
            style={{ cursor: "pointer" }}
          >
            Add Domain
          </div>

          <div
            className="card"
            onClick={() => navigate("/admin/manage-domains")}
            style={{ cursor: "pointer" }}
          >
            Manage Domains
          </div>
          <div className="card" onClick={loadRequests} style={{ cursor: loading ? "not-allowed" : "pointer", opacity: loading ? 0.5 : 1 }}>
            Teacher Requests
          </div>

          
          <div
            className="card"
            onClick={handleViewStudents}
            style={{ cursor: loading ? "not-allowed" : "pointer", opacity: loading ? 0.5 : 1 }}
          >
            View Students
          </div>
        </div>
        {showRequests && requests.length > 0 && (

            <table>
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {requests.map(req_req => (
                  <tr key={req_req._id}>
                    <td>{req_req.name}</td>
                    <td>{req_req.email}</td>
                    {/* <td>
                      {!req_req.rejected && (
                        <button
                          className={`approve-btn ${req_req.approved ? "done" : ""}`}
                          disabled={req_req.approved}
                          onClick={() => handleApprove(req_req._id)}

                        >
                          {req_req.approved ? "Approved" : "Approve"}
                        </button>
                      )}

                      <button
                        className={`reject-btn ${req_req.rejected ? "done" : ""}`}
                        disabled={req_req.rejected}
                        onClick={() => handleReject(req_req._id)}

                      >
                        {req_req.rejected ? "Rejected" : "Reject"}
                      </button>
                    </td> */}
                   {/* <td>
                      {req_req.status === "pending" && (
                        <>
                          <button
                            className="approve-btn"
                            onClick={() => handleApprove(req_req._id)}
                          >
                            Approve
                          </button>

                          <button
                            className="reject-btn"
                            onClick={() => handleReject(req_req._id)}
                          >
                            Reject
                          </button>
                        </>
                      )}

                      {req_req.status === "approved" && (
                        <span className="approved-text">Approved</span>
                      )}

                      {req_req.status === "rejected" && (
                        <span className="rejected-text">Rejected</span>
                      )}
                    </td> */}
                  {/* <td>
                      {req_req.status !== "approved" && (
                        <button
                          className="approve-btn"
                          onClick={() => handleApprove(req_req._id)}
                        >
                          Approve
                        </button>
                      )}

                      {req_req.status !== "rejected" && (
                        <button
                          className="reject-btn"
                          onClick={() => handleReject(req_req._id)}
                        >
                          Reject
                        </button>
                      )}

                      {req_req.status === "approved" && (
                        <span className="approved-text">Approved</span>
                      )}

                      {req_req.status === "rejected" && (
                        <span className="rejected-text">Rejected</span>
                      )}
                    </td> */}
                    <td>
                  <button
                    className="approve-btn"
                    disabled={req_req.status === "approved"}
                    onClick={() => handleApprove(req_req._id)}
                  >
                    {req_req.status === "approved" ? "Approved" : "Approve"}
                  </button>

                  <button
                    className="reject-btn"
                    disabled={req_req.status === "rejected"}
                    onClick={() => handleReject(req_req._id)}
                  >
                    {req_req.status === "rejected" ? "Rejected" : "Reject"}
                  </button>
                </td>
                </tr>
                ))}
              </tbody>
            </table>
          )}

        {showStudents && (
          <div className="students-section">
            <h2>All Students</h2>
            {loading ? (
              <p>Loading students...</p>
            ) : students.length === 0 ? (
              <p>No students found.</p>
            ) : (
              <table className="students-table">
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Program</th>
                    <th>Year</th>
                  </tr>
                </thead>
                <tbody>
                  {students.map((student) => (
                    <tr key={student._id}>
                      <td>{student.name}</td>
                      <td>{student.email}</td>
                      <td>
                        {student.program
                          ? Array.isArray(student.program)
                            ? student.program.join(", ")
                            : student.program
                          : "N/A"}
                      </td>
                      <td>{student.year || "N/A"}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        )}
      </div>
    </>
  );
}
