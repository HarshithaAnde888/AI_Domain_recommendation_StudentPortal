import { useEffect, useState } from "react";
import axios from "axios";
import Navbar from "../../components/StudentNavbar";

import { useNavigate } from "react-router-dom";
import "../../styles/teacherProfile.css";
export default function MyProfile() {
  const user = JSON.parse(localStorage.getItem("user"));
  const navigate = useNavigate();
  const domainSubjects = {
  "Web Development": "HTML, CSS, JavaScript, React, Node.js, MongoDB, Express",
  "Mobile App Development": "Java, Kotlin, Flutter, React Native",
  "Data Science": "Python, Pandas, NumPy, Machine Learning, Data Visualization",
  "Artificial Intelligence": "Machine Learning, Deep Learning, NLP, Computer Vision",
  "Machine Learning": "Python, Scikit-learn, TensorFlow, Keras",
  "Cyber Security": "Ethical Hacking, Network Security, Cryptography",
  "Cloud Computing": "AWS, Azure, Google Cloud, DevOps Basics",
  "DevOps": "Docker, Kubernetes, CI/CD, Linux",
  "Database Management": "MySQL, MongoDB, PostgreSQL, Oracle",
  "UI/UX Design": "Figma, Adobe XD, Wireframing",
  "Programming Fundamentals": "C, C++, Java, Python",
  "Blockchain Development": "Solidity, Ethereum, Smart Contracts, Web3.js, Truffle",
"Internet of Things (IoT)": "Arduino, Raspberry Pi, Python, MQTT, IoT Protocols"

};
  const [form, setForm] = useState({
    name: "",
    phone: "",
    domain: "",
    domainduration: "",
    subjects: "",
    location: "",
    college: ""
  });

  useEffect(() => {
    loadProfile();
  }, []);

  const loadProfile = async () => {
    const res = await axios.get(
      `http://localhost:5000/api/teacher/profile/${user.email}`
    );
    if (res.data) setForm(res.data);
  };

  const handleChange = (e) => {
  const { name, value } = e.target;

  // If domain changes → auto fill subjects
  if (name === "domain") {
    setForm({
      ...form,
      domain: value,
      subjects: domainSubjects[value] || ""
    });
  } else {
    setForm({
      ...form,
      [name]: value
    });
  }
};

  const saveProfile = async () => {
    await axios.post("http://localhost:5000/api/teacher/profile", {
      ...form,
      email: user.email
    });

    navigate("/teacher/profile");
  };

  return (
     <>
     <Navbar/>
  <div className="profile-page">
    <div className="profile-card">
      <div className="form-grid">
      
      <div className="profile-title">
  <h2>My Profile</h2>
</div>

      <div className="form-group">
        <label>Full Name</label>
        <input className="profile-input" name="name" value={form.name} onChange={handleChange}/>
      </div>

      <div className="form-group">
        <label>Email</label>
        <input className="profile-input" value={user.email} disabled/>
      </div>

      <div className="form-group">
        <label>Phone Number</label>
        <input className="profile-input" name="phone" value={form.phone} onChange={handleChange}/>
      </div>

      <div className="form-group">
  <label>Main Domain</label>
  <select
    className="profile-input"
    name="domain"
    value={form.domain}
    onChange={handleChange}
  >
    <option value="">-- Select Domain --</option>

    <option value="Web Development">Web Development</option>
    <option value="Mobile App Development">Mobile App Development</option>
    <option value="Data Science">Data Science</option>
    <option value="Artificial Intelligence">Artificial Intelligence</option>
    <option value="Machine Learning">Machine Learning</option>
    <option value="Cyber Security">Cyber Security</option>
    <option value="Cloud Computing">Cloud Computing</option>
    <option value="DevOps">DevOps</option>
    <option value="Database Management">Database Management</option>
    <option value="UI/UX Design">UI/UX Design</option>
    <option value="Programming Fundamentals">Programming Fundamentals</option>
    <option value="Blockchain Development">Blockchain Development</option>
    <option value="Internet of Things (IoT)">Internet of Things (IoT)</option>

  </select>
</div>

      <div className="form-group">
        <label>Teaching Duration (Months)</label>
        <input className="profile-input" name="domainduration" value={form.domainduration} onChange={handleChange}/>
      </div>

      <div className="form-group">
        <label>Subjects</label>
          <input
            className="profile-input"
            name="subjects"
            value={form.subjects}
            readOnly
          />     
           </div>

      <div className="form-group">
        <label>Location</label>
        <input className="profile-input" name="location" value={form.location} onChange={handleChange}/>
      </div>

      <div className="form-group">
        <label>Current College</label>
        <input className="profile-input" name="college" value={form.college} onChange={handleChange}/>
      </div>
    </div>
      <button className="sprofile-btn" onClick={saveProfile}>
        Save Profile
      </button>

    
  </div>
  </div>
  </>
);
}