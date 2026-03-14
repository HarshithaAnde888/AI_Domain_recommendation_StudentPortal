import { useState, useEffect } from "react";
import { getDomains } from "../../services/domainService";
import "../../styles/recommand.css";
import Navbar from "../../components/StudentNavbar";
import { useNavigate } from "react-router-dom";

export default function Recommendation() {

  const [branch, setBranch] = useState("");
  const [interests, setInterests] = useState([]);
  const [knownCourses, setKnownCourses] = useState([]);
  const [domains, setDomains] = useState([]);
  const [recommended, setRecommended] = useState([]);
  const navigate = useNavigate();

  // Fetch domains
  useEffect(() => {
    getDomains()
      .then(res => setDomains(res.data))
      .catch(err => console.error("Error fetching domains:", err));
  }, []);

  // Handle interests
  const handleInterestChange = (e) => {
    const value = e.target.value;

    setInterests(prev =>
      prev.includes(value)
        ? prev.filter(i => i !== value)
        : [...prev, value]
    );
  };

  // Handle courses
  const handleKnownCourseChange = (e) => {
    const value = e.target.value;

    setKnownCourses(prev =>
      prev.includes(value)
        ? prev.filter(c => c !== value)
        : [...prev, value]
    );
  };

  // AI recommendation request
  const recommend = async () => {

    if (!branch && interests.length === 0 && knownCourses.length === 0) {
      alert("Please select at least one option");
      return;
    }

    try {

      const res = await fetch("http://localhost:5000/api/recommend", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          branch,
          interests,
          knownCourses
        })
      });

      const data = await res.json();

      // If backend returns domain names, match with full domain objects
      let aiDomains = data.result;

// Convert AI text into array if needed
if (typeof aiDomains === "string") {
  aiDomains = aiDomains
    .split("\n")
    .map(d => d.replace(/^\d+\.\s*/, "").trim())
    .filter(Boolean);
}

const matchedDomains = domains.filter(d =>
  aiDomains.some(name =>
    name.toLowerCase().includes(d.name.toLowerCase())
  )
);

setRecommended(matchedDomains);


    } catch (error) {
      console.error("Recommendation error:", error);
      alert("Failed to get recommendations");
    }
  };

  return (
    <>
      <Navbar />

      <div className="recommend-box">

        <h2>Find Your Best Domain</h2>

        {/* Branch */}
        <div className="question">
          <label>Which branch are you in?</label>

          <select
            value={branch}
            onChange={(e) => setBranch(e.target.value)}
          >
            <option value="">Select Branch</option>
            <option value="Computer Science">Computer Science</option>
            <option value="IT">IT</option>
            <option value="Electronics">Electronics</option>
            <option value="Mechanical">Mechanical</option>
            <option value="Civil">Civil</option>
            <option value="AIML">AIML</option>
          </select>
        </div>

        {/* Interests */}
        <div className="question">

          <label>Your interests:</label>

          <div className="interests-checkboxes">

            <label>
              <input type="checkbox" value="coding" onChange={handleInterestChange}/>
              Coding
            </label>

            <label>
              <input type="checkbox" value="design" onChange={handleInterestChange}/>
              Design
            </label>

            <label>
              <input type="checkbox" value="analytics" onChange={handleInterestChange}/>
              Analytics
            </label>

            <label>
              <input type="checkbox" value="ai" onChange={handleInterestChange}/>
              AI / ML
            </label>

          </div>
        </div>

        {/* Known Courses */}
        <div className="question">

          <label>Courses / skills you already know:</label>

          <div className="interests-checkboxes">

            <label>
              <input type="checkbox" value="javascript" onChange={handleKnownCourseChange}/>
              JavaScript
            </label>

            <label>
              <input type="checkbox" value="python" onChange={handleKnownCourseChange}/>
              Python
            </label>

            <label>
              <input type="checkbox" value="react" onChange={handleKnownCourseChange}/>
              React
            </label>

            <label>
              <input type="checkbox" value="sql" onChange={handleKnownCourseChange}/>
              SQL
            </label>

            <label>
              <input type="checkbox" value="machine learning" onChange={handleKnownCourseChange}/>
              Machine Learning
            </label>

          </div>
        </div>

        <button onClick={recommend}>
          Recommend Domains
        </button>

        {/* Results */}

        {recommended.length > 0 && (

          <div className="result-box">

            <h3>Recommended Domains</h3>

            <div className="domain-grid">

              {recommended.map(d => (

                <div key={d._id} className="domain-card">

                  <h4
                    className="domain-title clickable"
                    onClick={() =>
                      navigate(`/student/recomm/${d._id}`)
                    }
                  >
                    {d.name}
                  </h4>

                </div>

              ))}

            </div>

          </div>

        )}

      </div>
    </>
  );
}
