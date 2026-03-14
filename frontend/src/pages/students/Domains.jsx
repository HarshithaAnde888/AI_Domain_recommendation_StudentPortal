import { useEffect, useState } from "react";
import { getDomains } from "../../services/domainService";
import DomainCard from "../../components/DomainCard";
import "../../styles/domains.css";
import Navbar from "../../components/StudentNavbar";
export default function Domains() {
  const [domains, setDomains] = useState([]);

  useEffect(() => {
    getDomains().then(res => setDomains(res.data));
  }, []);

  return (
        <>
      <Navbar />
    <div className="domain-page">
      <h2>Available Domains</h2>
      <div className="domain-grid">
        {domains.map(d => (
          <DomainCard key={d._id} domain={d} />
        ))}
      </div>
    </div>
      </>
  );
}
