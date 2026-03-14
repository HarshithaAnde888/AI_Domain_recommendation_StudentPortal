import { useState } from "react";
import axios from "axios";
import "../../styles/auth.css";
import { useNavigate } from "react-router-dom";
export default function ResetPassword() {
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();
  const resetPassword = async () => {
     if (!email || !otp || !password) {
    alert("All fields required");
    return;
  }
    try {
      await axios.post("http://localhost:5000/api/auth/reset-password", {
        email,
        otp,
        password
      });

      alert("Password reset successful");
      navigate("/");
    } catch (err) {
      alert(err.response?.data?.message || "Server error");
    }
  };

  return (
  <div className="auth-page">

    <div className="auth-container">
      <div className="auth-box">
        <h2>Reset Password</h2>

        <input
          placeholder="Email"
          value={email}
          onChange={e => setEmail(e.target.value)}
        />

        <input
          placeholder="OTP"
          value={otp}
          onChange={e => setOtp(e.target.value)}
        />

        <input
          type="password"
          placeholder="New Password"
          value={password}
          onChange={e => setPassword(e.target.value)}
        />

        <button onClick={resetPassword}>Reset Password</button>
      </div>
    </div>
    </div>
  );
}