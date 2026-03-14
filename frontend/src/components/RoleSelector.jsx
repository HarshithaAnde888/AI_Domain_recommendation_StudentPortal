import "../styles/auth.css"
export default function RoleSelector({ role, setRole }) {
  return (
    <div className="role-box">
      <button
        type="button"
        className={role === "student" ? "active" : ""}
        onClick={() => setRole("student")}
      >
        Student
      </button>
      <button
        type="button"
        className={role === "teacher" ? "active" : ""}
        onClick={() => setRole("teacher")}
      >
        Teacher
      </button>
    </div>
  );
}
