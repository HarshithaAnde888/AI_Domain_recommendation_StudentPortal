import { Link, useNavigate } from "react-router-dom";
import "../styles/studentNavbar.css"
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
<nav className={`snavbar ${role === "student" ? "student-nav" : ""}`}>    
    <h2 className="snavbar-title">Career Portal</h2>

      <div className="snav-links">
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
        <div className="sprofile" ref={profileRef}>            <img
          src="/profile-icon.png"
          alt="Profile"
          className="sprofile-icon"
          onClick={() => setShowProfile(!showProfile)}
        />

                          {showProfile && (
                <div className="sprofile-dropdown">

                  {(role === "student" ) && (
                    <>
                     
                      <p onClick={() => navigate("/profile")}>My Profile</p>

                       <p onClick={() => navigate("/my-domain")}>My Domain</p>

                      <p onClick={() => navigate("/my-certificate")}>My Certificate</p>

                    </>
                  )}
                  {(role === "teacher" ) && (
                    <>
                      {/* <p onClick={() => navigate("/my-domain")}>My Domain</p>

                      <p onClick={() => navigate("/my-certificate")}>My Certificate</p> */}

                      <p onClick={() => navigate("/teacher/profile")}>My Profile</p>
                    </>
                  )}
                  {(role === "admin" ) && (
                    <>
                      {/* <p onClick={() => navigate("/my-domain")}>My Domain</p>

                      <p onClick={() => navigate("/my-certificate")}>My Certificate</p> */}

                      <p onClick={() => navigate("/admin/profile")}>My Profile</p>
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
