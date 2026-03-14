import { useEffect, useState } from "react";
import { getDomains } from "../../services/domainService";
import "../../styles/admin.css";
import Navbar from "../../components/StudentNavbar";

export default function ManageDomains() {
  const [domains, setDomains] = useState([]);
  const [expandedDomain, setExpandedDomain] = useState(null); // store which domain is expanded

  useEffect(() => {
    getDomains()
      .then((res) => setDomains(res.data))
      .catch((err) => console.error("Failed to fetch domains:", err));
  }, []);

  const toggleExpand = (id) => {
    setExpandedDomain(expandedDomain === id ? null : id);
  };

  return (
    <>
      <Navbar />
      <div className="admin-list">
        <h2>Manage Domains</h2>

        <div className="domains-grid">
          {domains.map((d) => (
            <div
              key={d._id}
              className="domain-card"
              onClick={() => toggleExpand(d._id)}
            >
              <h3>{d.name}</h3>
              <p className="demand-level">{d.demandLevel}</p>

              {expandedDomain === d._id && (
                <div className="domain-details">
                  <p><strong>Description:</strong> {d.description}</p>
                  <p>
                    <strong>Skills:</strong>{" "}
                    {d.skills && d.skills.length > 0
                      ? d.skills.join(", ")
                      : "N/A"}
                  </p>
                  <p>
                    <strong>Projects:</strong>{" "}
                    {d.projects && d.projects.length > 0
                      ? d.projects.join(", ")
                      : "N/A"}
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
