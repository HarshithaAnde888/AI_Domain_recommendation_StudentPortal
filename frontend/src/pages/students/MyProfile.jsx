import { useState, useEffect, useMemo } from "react";
import {
  getStudentProfile,
  updateStudentProfile
} from "../../services/studentService";
import Navbar from "../../components/StudentNavbar"
export default function MyProfile() {
  const userData = JSON.parse(localStorage.getItem("user")) || {};

  const [collegeQuery, setCollegeQuery] = useState("");
  const [collegeResults, setCollegeResults] = useState([]);
  const [loading, setLoading] = useState(true);

  const [profile, setProfile] = useState({
    name: userData.name || "",
    mobile: userData.mobile || "",
    email: userData.email || "",
    dob: "",
    gender: "",
    pincode: "",
    district: "",
    state: "",
    country: "India",
    profession: "student",
    currentYear: "",
    graduationYear: "",
    college: "",
    studentId: "",
    higherEducation: "",
    degree: ""
  });

  // Graduation years
  const years = useMemo(() => {
    const arr = [];
    for (let y = 1950; y <= 2031; y++) arr.push(y);
    return arr;
  }, []);

  /* ---------------- LOAD PROFILE FROM DB ---------------- */

  useEffect(() => {
    if (!userData.email) return;

    getStudentProfile(userData.email)
      .then(res => {
        if (res.data) {
          setProfile(res.data);
          setCollegeQuery(res.data.college || "");
        }
      })
      .finally(() => setLoading(false));
  }, [userData.email]);

  /* ---------------- COLLEGE SEARCH ---------------- */

  useEffect(() => {
    if (collegeQuery.length > 2 && profile.state && profile.district) {
      fetch(
        `https://colleges-api.onrender.com/colleges/${encodeURIComponent(
          profile.state
        )}/${encodeURIComponent(profile.district)}?search=${collegeQuery}`
      )
        .then(res => res.json())
        .then(data => setCollegeResults(data.colleges || []))
        .catch(() => setCollegeResults([]));
    } else setCollegeResults([]);
  }, [collegeQuery, profile.state, profile.district]);

  /* ---------------- HANDLERS ---------------- */

  const handleChange = e => {
    setProfile(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handlePincode = async e => {
    const pin = e.target.value;
    setProfile(prev => ({ ...prev, pincode: pin }));

    if (pin.length === 6) {
      const res = await fetch(`https://api.postalpincode.in/pincode/${pin}`);
      const data = await res.json();

      if (data[0]?.Status === "Success") {
        setProfile(prev => ({
          ...prev,
          district: data[0].PostOffice[0].District,
          state: data[0].PostOffice[0].State,
          country: "India"
        }));
      }
    }
  };

  const handleSubmit = async () => {
    try {
      const res = await updateStudentProfile(profile.email, profile);

      setProfile(res.data);
      localStorage.setItem("user", JSON.stringify(res.data));

      alert("Profile Updated Successfully");
    } catch (err) {
      console.error(err);
      alert("Update Failed");
    }
  };

  if (loading) return <p style={{ textAlign: "center" }}>Loading profile...</p>;

  return (
    <>
    <Navbar></Navbar>
    <div style={{ padding: "40px", maxWidth: "900px", margin: "auto" }}>
    <h2 style={{ textAlign: "center", marginBottom: "30px" }}>
      My Profile
    </h2>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "15px" }}>
        <Input label="Name" name="name" value={profile.name} onChange={handleChange} />
        <Input label="Mobile" name="mobile" value={profile.mobile} onChange={handleChange} />
        <Input label="Email" value={profile.email} readOnly />
        <Input label="DOB" type="date" name="dob" value={profile.dob} onChange={handleChange} />

        <Select label="Gender" name="gender" value={profile.gender} onChange={handleChange}>
          <option value="">Select</option>
          <option>Male</option>
          <option>Female</option>
          <option>Other</option>
        </Select>

        <Input label="Pincode" name="pincode" value={profile.pincode} onChange={handlePincode} />
        <Input label="District" name="district" value={profile.district} onChange={handleChange} />
        <Input label="State" name="state" value={profile.state} onChange={handleChange} />
        <Input label="Country" value={profile.country} readOnly />
        <Input label="Profession" value={profile.profession} readOnly />

        <h3 style={{ gridColumn: "1/-1" }}>College Details</h3>

        <Select label="Degree" name="degree" value={profile.degree} onChange={handleChange}>
          <option value="">Select</option>
          <option>Diploma</option>
          <option>BTech</option>
          <option>MTech</option>
          <option>Other</option>
        </Select>

        <Select label="Higher Education" name="higherEducation" value={profile.higherEducation} onChange={handleChange}>
          <option value="">Select</option>
          <option>Diploma</option>
          <option>3 year-Bachelor</option>
          <option>4 year-Bachelor</option>
          <option>5 year-Bachelor</option>
        </Select>

        <Select label="Current Year" name="currentYear" value={profile.currentYear} onChange={handleChange}>
          <option value="">Select</option>
          {[1,2,3,4,5].map(y => <option key={y}>{y}</option>)}
        </Select>

        <Select label="Graduation Year" name="graduationYear" value={profile.graduationYear} onChange={handleChange}>
          <option value="">Select</option>
          {years.map(y => <option key={y}>{y}</option>)}
        </Select>

        <div style={{ position: "relative" }}>
          <label>College</label>
          <input
            value={collegeQuery}
            onChange={e => {
              setCollegeQuery(e.target.value);
              setProfile(prev => ({ ...prev, college: e.target.value }));
            }}
            style={inputStyle}
          />

          {collegeResults.length > 0 && (
            <ul style={listStyle}>
              {collegeResults.map((c, i) => (
                <li
                  key={i}
                  onClick={() => {
                    setCollegeQuery(c.Name);
                    setProfile(prev => ({ ...prev, college: c.Name }));
                    setCollegeResults([]);
                  }}
                >
                  {c.Name}
                </li>
              ))}
            </ul>
          )}
        </div>

        <Input label="Student ID" name="studentId" value={profile.studentId} onChange={handleChange} />
      </div>

      <button style={btnStyle} onClick={handleSubmit}>Update Profile</button>
    </div>
    </>
  );
}

/* ---------- SMALL COMPONENTS ---------- */

function Input({ label, ...props }) {
  return (
    <div>
      <label>{label}</label>
      <input {...props} style={inputStyle} />
    </div>
  );
}

function Select({ label, children, ...props }) {
  return (
    <div>
      <label>{label}</label>
      <select {...props} style={inputStyle}>{children}</select>
    </div>
    
  );

}

/* ---------- STYLES ---------- */

const inputStyle = {
  width: "100%",
  padding: "8px",
  borderRadius: "6px",
  border: "1px solid #ccc"
};

const listStyle = {
  position: "absolute",
  width: "100%",
  background: "white",
  border: "1px solid #ccc",
  maxHeight: "150px",
  overflowY: "auto",
  listStyle: "none",
  zIndex: 10
};

const btnStyle = {
  marginTop: "25px",
  padding: "10px 30px",
  background: "#4caf50",
  color: "white",
  border: "none",
  borderRadius: "6px",
  cursor: "pointer",
  display: "block",
  marginLeft: "auto",
  marginRight: "auto"
};