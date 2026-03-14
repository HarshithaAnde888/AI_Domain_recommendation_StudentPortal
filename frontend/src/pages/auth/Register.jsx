import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { registerUser, requestTeacher } from "../../services/authServices";
import RoleSelector from "../../components/RoleSelector";
import "../../styles/auth.css";

const Register = () => {
  const navigate = useNavigate();
  const [role, setRole] = useState("student");

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    program: "",
    year: ""
  });

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  // STUDENT REGISTER
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const payload = {
        name: form.name,
        email: form.email,
        password: form.password,
        role: "student",
        program: form.program,
        year: form.year
      };

      await registerUser(payload);
      alert("Student registered successfully!");
      navigate("/login");
    } catch (error) {
      alert(error.response?.data?.message || "Registration failed");
    }
  };

  // TEACHER REQUEST (ADMIN APPROVAL)
  const handleRequest = async (e) => {
    e.preventDefault();
    try {
      const payload = {
        name: form.name,
        email: form.email,
        password: form.password,
        role: "teacher"
      };

      await requestTeacher(payload);
      alert("Teacher request sent to admin. Please wait for approval.");
      navigate("/login");
    } catch (error) {
      alert(error.response?.data?.message || "Request failed");
    }
  };

  // Dynamic year list
  const getYearOptions = () => {
    if (form.program === "BTech") return ["1st", "2nd", "3rd", "4th"];
    if (form.program === "Degree") return ["1st", "2nd", "3rd"];
    return [];
  };

  return (
    <div className="auth-page">
    <div className="auth-container">
      <RoleSelector role={role} setRole={setRole} />

      <form>
        <h2>Register</h2>

        <input
          name="name"
          placeholder="Name"
          value={form.name}
          onChange={handleChange}
          required
        />

        <input
          name="email"
          type="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
          required
        />

        <input
          type="password"
          name="password"
          placeholder="Password"
          value={form.password}
          onChange={handleChange}
          required
        />

        {role === "student" && (
          <>
            <select
              name="program"
              value={form.program}
              onChange={(e) => {
                handleChange(e);
                setForm((prev) => ({ ...prev, year: "" }));
              }}
              required
            >
              <option value="">Select Program</option>
              <option value="BTech">BTech</option>
              <option value="Degree">Degree</option>
            </select>

            <select
              name="year"
              value={form.year}
              onChange={handleChange}
              required
              disabled={!form.program}
            >
              <option value="">Select Year</option>
              {getYearOptions().map((yr) => (
                <option key={yr} value={yr}>
                  {yr} Year
                </option>
              ))}
            </select>

            <button onClick={handleSubmit}>Register</button>
          </>
        )}

        {role === "teacher" && (
          <button onClick={handleRequest}>Request</button>
        )}
      </form>
    </div>
    </div>
  );
};

export default Register;
