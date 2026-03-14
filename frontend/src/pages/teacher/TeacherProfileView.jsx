// import { useEffect, useState } from "react";
// import axios from "axios";
// import "../../styles/teacherProfile.css";
// import { useNavigate } from "react-router-dom";

// export default function TeacherProfileView() {
//   const user = JSON.parse(localStorage.getItem("user"))||{};
//   const navigate = useNavigate();

//   const [profile, setProfile] = useState(null);

//   useEffect(() => {
//     loadProfile();
//   }, []);

//   const loadProfile = async () => {
//     const res = await axios.get(
//       `http://localhost:5000/api/teacher/profile/${user.email}`
//     );

//     setProfile(res.data || {});
//   };

//   if (!profile) return navigate("/teacher/MyProfile");

 
// return (
//   <div className="profile-page">
//     <div className="profile-card">

//       <div className="back-text" onClick={() => navigate("/teacher/dashboard")}>
//         ← Back
//       </div>

//       <h2 className="profile-heading">Teacher Profile</h2>

//       <div className="profile-row">
//         <div className="label">Name</div>
//         <div className="value">{profile.name}</div>
//       </div>

//       <div className="profile-row">
//         <div className="label">Email</div>
//         <div className="value">{user.email}</div>
//       </div>

//       <div className="profile-row">
//         <div className="label">Phone</div>
//         <div className="value">{profile.phone}</div>
//       </div>

//       <div className="profile-row">
//         <div className="label">Domain</div>
//         <div className="value">{profile.domain}</div>
//       </div>

//       <div className="profile-row">
//         <div className="label">Duration</div>
//         <div className="value">{profile.domainduration} months</div>
//       </div>

//       <div className="profile-row">
//         <div className="label">Subjects</div>
//         <div className="value subjects">{profile.subjects}</div>
//       </div>

//       <div className="profile-row">
//         <div className="label">Location</div>
//         <div className="value">{profile.location}</div>
//       </div>

//       <div className="profile-row">
//         <div className="label">College</div>
//         <div className="value">{profile.college}</div>
//       </div>

//       <button
//         className="profile-btn"
//         onClick={() => navigate("/teacher/myprofile")}
//       >
//         Edit Profile
//       </button>

//     </div>
//   </div>
// );}
import { useEffect, useState } from "react";
import axios from "axios";
import "../../styles/teacherProfile.css";
import { useNavigate } from "react-router-dom";

export default function TeacherProfileView() {
  const user = JSON.parse(localStorage.getItem("user")) || {};
  const navigate = useNavigate();

  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!user.email) {
      navigate("/");
      return;
    }

    loadProfile();
  }, []);

  const loadProfile = async () => {
    try {
      const res = await axios.get(
        `http://localhost:5000/api/teacher/profile/${user.email}`
      );

      if (!res.data || Object.keys(res.data).length === 0) {
        navigate("/teacher/myprofile");   // redirect if profile not created
      } else {
        setProfile(res.data);
      }
    } catch (error) {
      console.error("Error loading profile:", error);
      navigate("/teacher/myprofile");
    } finally {
      setLoading(false);
    }
  };

  // ✅ Show loading state
  if (loading) {
    return <div className="profile-loading">Loading Profile...</div>;
  }

  // Safety check
  if (!profile) return null;

  return (
    <div className="profile-page">
      <div className="profile-card">

        <div
          className="back-text"
          onClick={() => navigate("/teacher/dashboard")}
        >
          ← Back
        </div>

        <h2 className="profile-heading">Teacher Profile</h2>

        <div className="profile-row">
          <div className="label">Name</div>
          <div className="value">{profile.name}</div>
        </div>

        <div className="profile-row">
          <div className="label">Email</div>
          <div className="value">{user.email}</div>
        </div>

        <div className="profile-row">
          <div className="label">Phone</div>
          <div className="value">{profile.phone}</div>
        </div>

        <div className="profile-row">
          <div className="label">Domain</div>
          <div className="value">{profile.domain}</div>
        </div>

        <div className="profile-row">
          <div className="label">Duration</div>
          <div className="value">{profile.domainduration} months</div>
        </div>

        <div className="profile-row">
          <div className="label">Subjects</div>
          <div className="value subjects">{profile.subjects}</div>
        </div>

        <div className="profile-row">
          <div className="label">Location</div>
          <div className="value">{profile.location}</div>
        </div>

        <div className="profile-row">
          <div className="label">College</div>
          <div className="value">{profile.college}</div>
        </div>

        <button
          className="profile-btn"
          onClick={() => navigate("/teacher/myprofile")}
        >
          Edit Profile
        </button>

      </div>
    </div>
  );
}