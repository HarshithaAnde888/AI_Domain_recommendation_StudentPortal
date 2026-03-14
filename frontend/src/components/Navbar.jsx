import { Link, useNavigate } from "react-router-dom";
import "../styles/navbar.css"
import { useState, useRef, useEffect} from "react";
export default function Navbar() {
  const navigate = useNavigate();
  const role = localStorage.getItem("role");
  const user = JSON.parse(localStorage.getItem("user"));
const [showProfile, setShowProfile] = useState(false);
  const profileRef = useRef(null);

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    localStorage.removeItem("user");
    navigate("/");
  };
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (profileRef.current && !profileRef.current.contains(event.target)) {
        setShowProfile(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);
  return (
<nav className={`navbar ${role === "student" ? "student-nav" : ""}`}>    
      <h2 className="navbar-title">Career Portal</h2>

      <div className="nav-links">
        {role === "student" && (
          <>
            <Link to="/student/dashboard">Dashboard</Link>
            <Link to="/student/domains">Domains</Link>
            <Link to="/student/recommend">Recommend</Link>
          </>
        )}

        {role === "admin" && (
          <>
            <Link to="/admin/dashboard">Dashboard</Link>
            
          </>
        )}
        {role === "teacher" && (
          <>
            <Link to="/teacher/dashboard">Dashboard</Link>
            
          </>
        )}
        {user && (
        <div className="profile" ref={profileRef}>            <img
          src="/profile-icon.png"
          alt="Profile"
          className="profile-icon"
          onClick={() => setShowProfile(!showProfile)}
        />
{/* 
            {showProfile && (
              <div className="profile-dropdown">
                <p><strong>Name:</strong> {user.name}</p>
                <p><strong>Email:</strong> {user.email}</p>
                <p><strong>Role:</strong> {role}</p>
                {role === "student" && user.courses && (
                  <div>
                    <strong>Courses:</strong>
                    <ul>
                      {user.courses.map((course, idx) => (
                        <li key={idx}>{course}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            )} */}


            

                          {showProfile && (
                <div className="profile-dropdown">

                  {(role === "student" ) && (
                    <>
                      <p onClick={() => navigate("/my-domain")}>My Domain</p>

                      <p onClick={() => navigate("/my-certificate")}>My Certificate</p>

                      <p onClick={() => navigate("/profile")}>My Profile</p>
                    </>
                  )}
                  {(role === "teacher" ) && (
                    <>
                      {/* <p onClick={() => navigate("/my-domain")}>My Domain</p>

                      <p onClick={() => navigate("/my-certificate")}>My Certificate</p> */}

                      <p onClick={() => navigate("/teacher/profile")}>My Profile</p>
                    </>
                  )}

                </div>
              )}
          </div>
        )}

        <button onClick={logout}>Logout</button>
      </div>
    </nav>
  );
}
