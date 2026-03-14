import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "../../styles/auth.css";

export default function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const navigate = useNavigate();

  const submitEmail = async () => {
    if (!email) return alert("Enter email");

    setLoading(true);
    setMessage("");

    try {
      await axios.post("http://localhost:5000/api/auth/forgot-password", {
        email
      });

      setMessage("OTP sent to your email");

      // move to reset page after 1.5 sec
      setTimeout(() => {
        navigate("/reset-password");
      }, 1500);

    } catch (err) {
      setMessage(err.response?.data?.message || "Server error");
    } finally {
      setLoading(false);
    }
  };

  return (
     <div className="auth-page">
    <div className="forgot-container">
      <div className="forgot-box">
        <h2>Forgot Password</h2>

        <input
          placeholder="Enter email"
          value={email}
          onChange={e => setEmail(e.target.value)}
        />

        <button onClick={submitEmail} disabled={loading}>
          {loading ? "Sending..." : "Send OTP"}
        </button>

        {message && <p>{message}</p>}
      </div>
   </div>
   </div>
   
  );
}