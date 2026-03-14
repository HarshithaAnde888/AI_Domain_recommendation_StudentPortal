import React from "react";
import { useNavigate } from "react-router-dom";
import "../styles/landing.css";

export default function LandingPage() {
  const navigate = useNavigate();

  return (
    <div className="landing-page">

      {/* Navbar */}
      <header className="navbar">
        <div className="logo">Student_Domain</div>
        <div className="nav-buttons">
          <button className="login-btn" onClick={() => navigate("/login")}>
            Login
          </button>
          <button className="signup-btn" onClick={() => navigate("/register")}>
            Sign Up
          </button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="hero">
        <div className="hero-left">
          <h1>Discover Your Perfect Tech Domain with AI 🚀</h1>
          <p>
            Get AI-powered domain recommendations based on your courses and interests.
            Learn from teachers. Complete assignments. Build your future.
          </p>
          <div className="hero-buttons">
            <button className="primary-btn" onClick={() => navigate("/signup")}>
              Get Started
            </button>
            <button className="secondary-btn" onClick={() => navigate("/login")}>
              Login
            </button>
          </div>
        </div>

        <div className="hero-right">
          <div className="floating-card">🤖 AI Recommendation</div>
          <div className="floating-card">📚 Explore Domains</div>
          <div className="floating-card">📝 Assignments</div>
        </div>
      </section>

      {/* Domains Section */}
      {/* <section className="domains">
        <h2>Popular Domains</h2>
        <div className="domain-grid">
          <div className="domain-card">Web Development</div>
          <div className="domain-card">Mobile App Development</div>
          <div className="domain-card">ML & AI</div>
          <div className="domain-card">Cyber Security</div>
          <div className="domain-card">Blockchain</div>
          <div className="domain-card">Cloud Computing</div>
          <div className="domain-card">IoT</div>
        </div>
      </section> */}

      {/* Roles Section */}
      <section className="roles">
        <h2>Platform Roles</h2>
        <div className="role-container">

          <div className="role-card">
            <h3>👨‍🎓 Student</h3>
            <p>
              Register for domains, explore courses, receive assignments,
              and get AI-based recommendations.
            </p>
          </div>

          <div className="role-card">
            <h3>👨‍🏫 Teacher</h3>
            <p>
              Upload daily learning videos, manage assignments,
              and guide students until domain completion.
            </p>
          </div>

          <div className="role-card">
            <h3>👨‍💼 Admin</h3>
            <p>
              Manage students, teachers, and domains.
              Add new domains and monitor system activities.
            </p>
          </div>

        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <p>© 2026 Student_Domain | AI Powered Learning Platform</p>
      </footer>

    </div>
  );
}