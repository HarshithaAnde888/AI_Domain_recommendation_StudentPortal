import { useNavigate } from "react-router-dom";

export default function DomainCard({ domain }) {
  const navigate = useNavigate();

  return (
    <div className="domain-card" onClick={() => navigate(`/student/domain/${domain._id}`)}>
      <h3>{domain.name}</h3>
      <p>{domain.demandLevel} Demand</p>
    </div>
  );
}
