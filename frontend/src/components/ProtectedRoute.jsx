import { Navigate } from "react-router-dom";

export default function ProtectedRoute({ children, role }) {
  const token = localStorage.getItem("token");
  const userRole = localStorage.getItem("role");

  // If not logged in
  if (!token) return <Navigate to="/login" replace />;

  // If user role doesn't match
  if (role && userRole !== role) return <Navigate to="/" replace />;

  return children;
}
