import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";
import { loginUser } from "../../services/authServices";
import RoleSelector from "../../components/RoleSelector";
import "../../styles/auth.css";

export default function Login() {
  const [role, setRole] = useState("student");
  const [data, setData] = useState({ email: "", password: "" });
  const navigate = useNavigate();

  const handleSubmit = async e => {
    e.preventDefault();
    try {
      const res = await loginUser({ ...data, role });

      localStorage.setItem("token", res.data.token);
      localStorage.setItem("role", res.data.user.role);
      localStorage.setItem("user", JSON.stringify(res.data.user));

      if (res.data.user.role === "admin") {
        navigate("/admin/dashboard");
      } 
      else if (res.data.user.role === "teacher") {
        navigate("/teacher/dashboard");
      } 
      else {
        navigate("/student/dashboard");
      }

    } catch (err) {
      const status = err.response?.status;
      const message = err.response?.data?.message;

      if (status === 404) {
        alert("User not registered. Redirecting to register page.");
        navigate("/register");
      } else if (status === 400) {
        alert(message || "Incorrect password");
      } else {
        alert("Login  failed");
      }
    }
  };

  return (
    <div className="auth-page">
    <div className="auth-container">
      <h2>Login</h2>
      {/* <RoleSelector role={role} setRole={setRole} /> */}

      <form onSubmit={handleSubmit}>
        <input
          placeholder="Email"
          value={data.email}
          onChange={e => setData({ ...data, email: e.target.value })}
          required
        />
        <input
          type="password"
          placeholder="Password"
          value={data.password}
          onChange={e => setData({ ...data, password: e.target.value })}
          required
        />
        <button type="submit">Login</button>
        <p style={{ marginTop: "15px", textAlign: "center" }}>
        New user?{" "}
        <Link to="/register" style={{ color: "#3b82f6", fontWeight: "bold" }}>
          Register here
        </Link>
        </p>
        <p style={{ marginTop: "20px", textAlign: "center",color: "#3b82f6"}}>
        {" "}
        <Link to="/forgot-password">Forgot Password?</Link>
      </p>
      </form>
    </div>
    </div>
  );
}
