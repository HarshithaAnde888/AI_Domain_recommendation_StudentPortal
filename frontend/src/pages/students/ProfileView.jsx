import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getStudentProfile } from "../../services/studentService";
import "../../styles/profileView.css";

export default function ProfileView() {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user")) || {};

  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user.email) {
      navigate("/");
      return;
    }

    getStudentProfile(user.email)
      .then(res => {
        if (!res.data || Object.keys(res.data).length === 0) {
          navigate("/my-profile");
        } else {
          setProfile(res.data);
        }
      })
      .catch(() => navigate("/my-profile"))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <div className="profile-loading">Loading...</div>;
  if (!profile) return null;

  return (
    <div className="profile-container">

      <div className="profile-card">

        <div
          className="back-btn"
          onClick={() => navigate("/student/dashboard")}
        >
          ← Back
        </div>

        <h2 className="profile-title">Student Profile</h2>

        <Grid label="Name" value={profile.name} />
        <Grid label="Mobile" value={profile.mobile} />
        <Grid label="Email" value={profile.email} />
        <Grid label="DOB" value={profile.dob} />
        <Grid label="Gender" value={profile.gender} />
        <Grid label="Pincode" value={profile.pincode} />
        <Grid label="District" value={profile.district} />
        <Grid label="State" value={profile.state} />
        <Grid label="Country" value={profile.country} />
        <Grid label="Degree" value={profile.degree} />
        <Grid label="Higher Education" value={profile.higherEducation} />
        <Grid label="Current Year" value={profile.currentYear} />
        <Grid label="Graduation Year" value={profile.graduationYear} />
        <Grid label="College" value={profile.college} />
        <Grid label="Student ID" value={profile.studentId} />

        <button
          className="edit-btn"
          onClick={() => navigate("/my-profile")}
        >
          Edit Profile
        </button>

      </div>
    </div>
  );
}

function Grid({ label, value }) {
  return (
    <div className="profile-row">
      <span className="label">{label}</span>
      <span className="value">{value || "-"}</span>
    </div>
  );
}