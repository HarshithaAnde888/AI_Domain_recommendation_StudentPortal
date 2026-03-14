import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import "../../styles/myDomain.CSS";
import Navbar from "../../components/StudentNavbar"
export default function MyDomain() {
  const [domains, setDomains] = useState([]);
  const user = JSON.parse(localStorage.getItem("user"));
  const navigate = useNavigate();

  useEffect(() => {
    if (user?.email) {
      fetchDomains();
    }
  }, []);

  const fetchDomains = async () => {
    try {
      const res = await axios.get(
        `http://localhost:5000/api/domain-selected/user-domains/${user.email}`
      );
      setDomains(res.data);
    } catch (error) {
      console.error("Error fetching domains:", error);
    }
  };

  const goToCourse = (domain) => {
    navigate("/course", { state: { domain } });
  };

  return (
   <>
   <Navbar></Navbar>
    <div className="my-domain-container">
      <h2 className="my-domain-title">My Domains</h2>

      {domains.length > 0 ? (
        <div className="domain-grid">
          {domains.map((domain, index) => (
            <div className="domain-card" key={index}>
              <h3>{domain}</h3>

              <button
                className="domain-btn"
                onClick={() => goToCourse(domain)}
              >
                Go to Course
              </button>
            </div>
          ))}
        </div>
      ) : (
        <p className="empty-text">No domain assigned yet.</p>
      )}
    </div></>
  );
}