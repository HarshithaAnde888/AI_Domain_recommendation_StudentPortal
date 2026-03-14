import { useState } from "react";
import { addDomain } from "../../services/domainService";
import "../../styles/admin.css";
import Navbar from "../../components/StudentNavbar";

export default function AddDomain() {
  const initialState = {
    name: "",
    description: "",
    demandLevel: "",
    skills: "",
    projects: ""
  };

  const [domain, setDomain] = useState(initialState);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      // Send domain to backend
      await addDomain({
        ...domain,
        skills: domain.skills.split(",").map((s) => s.trim()),
        projects: domain.projects.split(",").map((p) => p.trim())
      });

      alert("Domain Added Successfully!");

      // CLEAR FORM
      setDomain(initialState);

    } catch (err) {
      alert(err.response?.data?.message || "Failed to add domain");
    }
  };

  return (
    <>
      <Navbar />
      <form className="admin-form" onSubmit={handleSubmit}>
        <h2>Add Domain</h2>

        <input
          type="text"
          placeholder="Domain Name"
          value={domain.name}
          onChange={(e) => setDomain({ ...domain, name: e.target.value })}
          required
        />

        <textarea
          placeholder="Description"
          value={domain.description}
          onChange={(e) => setDomain({ ...domain, description: e.target.value })}
          required
        />

        <select
          value={domain.demandLevel}
          onChange={(e) => setDomain({ ...domain, demandLevel: e.target.value })}
          required
        >
          <option value="">Select Demand</option>
          <option value="High">High</option>
          <option value="Medium">Medium</option>
          <option value="Low">Low</option>
        </select>

        <input
          placeholder="Skills (comma separated)"
          value={domain.skills}
          onChange={(e) => setDomain({ ...domain, skills: e.target.value })}
          required
        />

        <input
          placeholder="Projects (comma separated)"
          value={domain.projects}
          onChange={(e) => setDomain({ ...domain, projects: e.target.value })}
          required
        />

        <button type="submit">Add Domain</button>
      </form>
    </>
  );
}
