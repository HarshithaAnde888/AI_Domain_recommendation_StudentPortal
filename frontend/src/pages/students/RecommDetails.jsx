import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { getDomainById } from "../../services/domainService";
import "../../styles/domains.css";
import Navbar from "../../components/Navbar";

export default function RecommDetails() {
  const { id } = useParams();
  const [domain, setDomain] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    getDomainById(id).then(res => setDomain(res.data));
  }, [id]);

  if (!domain) return <p className="loading-text">Loading...</p>;

  return (
    <>
      <Navbar />
      <div className="domain-details-page">
        <div className="details-header">
          <h1>Domain Details</h1>
          <button className="back-btn" onClick={() => navigate("/student/recommend")}>
            &larr; Back
          </button>
        </div>

        <div className="domain-details-card">
          <h2 className="domain-name">{domain.name}</h2>
          <p className="domain-desc">{domain.description}</p>

          <div className="domain-info">
            <span className={`demand-level ${domain.demandLevel.toLowerCase()}`}>
              Demand Level: {domain.demandLevel}
            </span>
          </div>

          <h3>Skills Required</h3>
          <div className="skills-list">
            {domain.skills?.length > 0
              ? domain.skills.map(skill => (
                  <span key={skill} className="skill-badge">{skill}</span>
                ))
              : <p>No skills listed</p>}
          </div>

          <h3>Projects</h3>
          <div className="projects-list">
            {domain.projects?.length > 0
              ? domain.projects.map(proj => (
                  <div key={proj} className="project-card">{proj}</div>
                ))
              : <p>No projects listed</p>}
          </div>
        </div>
      </div>
    </>
  );
}
