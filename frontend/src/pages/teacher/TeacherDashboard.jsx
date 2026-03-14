import Navbar from "../../components/Navbar";
import "../../styles/teacherDahboard.css";
import { useState, useEffect } from "react";
import axios from "axios";

export default function TeacherDashboard() {

  const user = JSON.parse(localStorage.getItem("user"));
  const [durationMonths, setDurationMonths] = useState(0);
const [totalWeeks, setTotalWeeks] = useState(0);
  const [week, setWeek] = useState(1);
  const [day, setDay] = useState(1);
  const [domain, setDomain] = useState("");
  const [title, setTitle] = useState("");
  const [video, setVideo] = useState(null);
  const [thumbnail, setThumbnail] = useState(null);
  const [pdf, setPdf] = useState(null);
  const [postedContent, setPostedContent] = useState([]);
const [selectedLesson, setSelectedLesson] = useState(null);
const [openWeeks, setOpenWeeks] = useState({});
  // ✅ ADDED
  const [activeTab, setActiveTab] = useState("post");
  const [studentProgress, setStudentProgress] = useState([]);
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);
const [sidebarOpen, setSidebarOpen] = useState(false);
 useEffect(() => {
  if (!durationMonths) return;

  const weeks = Math.round(durationMonths * 4.33);
  setTotalWeeks(weeks);

}, [durationMonths]);
useEffect(() => {
  const handleResize = () => {
    const mobile = window.innerWidth <= 768;
    setIsMobile(mobile);

    // Auto close sidebar when switching to large screen
    if (!mobile) {
      setSidebarOpen(false);
    }
  };

  window.addEventListener("resize", handleResize);
  return () => window.removeEventListener("resize", handleResize);
}, []);
  // ✅ Fetch teacher domain automatically
  useEffect(() => {
    const fetchTeacherDomain = async () => {
      try {
        const res = await axios.get(
          `http://localhost:5000/api/teacher/profile/${user.email}`
        );
        setDomain(res.data.domain);
         setDurationMonths(res.data.domainduration);

      } catch (err) {
        console.log(err);
      }
    };

    if (user?.email) {
      fetchTeacherDomain();
    }
  }, [user?.email]);

  // ✅ ADDED - Fetch student progress
  useEffect(() => {
    if (activeTab !== "progress" || !domain) return;

    const fetchStudentProgress = async () => {
      try {
        const res = await axios.get(
          `http://localhost:5000/api/progress/teacher/${domain}`
        );
        setStudentProgress(res.data);
      } catch (err) {
        console.log(err);
      }
    };

    fetchStudentProgress();
  }, [activeTab, domain]);
 useEffect(() => {
  if (activeTab !== "posted" || !domain) return;

  const fetchPostedContent = async () => {
    try {
      const res = await axios.get(
        `http://localhost:5000/api/content/by-domain/${domain}`
      );

      const sorted = res.data.sort(
        (a, b) => a.week - b.week || a.day - b.day
      );

      setPostedContent(sorted);
    } catch (err) {
      console.log(err);
    }
  };

  fetchPostedContent();
}, [activeTab, domain]);
  // ✅ Upload Content
  const handleSubmit = async () => {
    if (!title || !video) {
      alert("Fill required fields");
      return;
    }

    const formData = new FormData();
    formData.append("teacherEmail", user.email);
    formData.append("domain", domain);
    formData.append("week", week);
    formData.append("day", day);
    formData.append("title", title);
    formData.append("video", video);

    if (thumbnail) formData.append("thumbnail", thumbnail);
    if (pdf) formData.append("pdf", pdf);

    try {
      await axios.post(
        "http://localhost:5000/api/content/upload",
        formData,
      );

      alert("Content Uploaded Successfully");
    } catch (err) {
      console.log(err);
    }
  };
  const groupedContent = postedContent.reduce((acc, item) => {
  if (!acc[item.week]) acc[item.week] = [];
  acc[item.week].push(item);
  return acc;
}, {});
  return (
    <>
      <Navbar />

      <div className="dashboard-container">
        {/* Hamburger Icon (Mobile Only) */}
          {/* Mobile Toggle Button */}
          {isMobile && !sidebarOpen && (
            <div
              className="hamburger fade-in"
              onClick={() => setSidebarOpen(true)}
            >
              <div></div>
              <div></div>
              <div></div>
            </div>
          )}
        {/* Sidebar */}
       <div
          className={`sidebar ${
            isMobile ? (sidebarOpen ? "show" : "hide") : "desktop"
          }`}
        > 
          {isMobile && sidebarOpen && (
            <div
              className="close-btn"
              onClick={() => setSidebarOpen(false)}
            >
              ✕
            </div>
          )}
          <h2>Teacher Panel</h2>
          <ul>
            <li
              className={activeTab === "post" ? "active" : ""}
              onClick={() => setActiveTab("post")}
            >
              Post Content
            </li>

            <li
              className={activeTab === "progress" ? "active" : ""}
              onClick={() => setActiveTab("progress")}
            >
              Student Progress
            </li>

            <li
                className={activeTab === "posted" ? "active" : ""}
                onClick={() => setActiveTab("posted")}
              >
                Posted Content
              </li>
          </ul>
        </div>

        {/* Main Content */}
        <div className="dashboard-main">

          {/* ================= POST CONTENT ================= */}
          {activeTab === "post" && (
            <>
              <div className="dashboard-header">
                <h1>Weekly Content Manager</h1>
              </div>

              <div className="card">

                <div className="row">

                  {/* Domain Display */}
                  <div className="domain-display">
                    <label>Your Domain</label>
                    <p>{domain || "Loading..."}</p>
                  </div>

                  {/* Week */}
                  <div>
                    <label>Week</label>
                    <select
                      value={week}
                      onChange={e => setWeek(Number(e.target.value))}
                    >
                      {Array.from({ length: totalWeeks }, (_, i) => (
                        <option key={i + 1} value={i + 1}>
                          Week {i + 1}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Day */}
                  <div>
                    <label>Day</label>
                    <select value={day} onChange={e => setDay(Number(e.target.value))}>
                      <option value={1}>Monday (Day 1)</option>
                      <option value={2}>Tuesday (Day 2)</option>
                      <option value={3}>Wednesday (Day 3)</option>
                      <option value={4}>Thursday (Day 4)</option>
                      <option value={5}>Friday (Day 5)</option>
                      <option value={6}>Saturday (Day 6)</option>
                    </select>
                  </div>

                </div>

                <div className="upload-section">

                  <input
                    type="text"
                    placeholder="Content Title"
                    value={title}
                    onChange={e => setTitle(e.target.value)}
                  />

                  <label>Upload Video *</label>
                  <input
                    type="file"
                    accept="video/*"
                    onChange={e => setVideo(e.target.files[0])}
                  />

                  <label>Upload Thumbnail</label>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={e => setThumbnail(e.target.files[0])}
                  />

                  <label>Upload PDF</label>
                  <input
                    type="file"
                    accept=".pdf"
                    onChange={e => setPdf(e.target.files[0])}
                  />

                  <button onClick={handleSubmit}>
                    Upload Day {day} Content
                  </button>

                </div>

              </div>
            </>
          )}

          {/* ================= STUDENT PROGRESS ================= */}
          {activeTab === "progress" && (
            <>
              <div className="dashboard-header">
                <h1>Student Progress - {domain}</h1>
              </div>

              <div className="card">
                <table style={{ width: "100%", borderCollapse: "collapse" }}>
                  <thead>
                    <tr>
                      <th>Email</th>
                      <th>Completed</th>
                      <th>Total</th>
                      <th>Progress</th>
                    </tr>
                  </thead>
                  <tbody>
                    {studentProgress.length === 0 ? (
                      <tr>
                        <td colSpan="4">No Students Yet</td>
                      </tr>
                    ) : (
                      studentProgress.map((student, index) => (
                        <tr key={index}>
                          <td>{student.email}</td>
                          <td>{student.completedCount}</td>
                          <td>{student.totalLessons}</td>
                          <td>{student.percent}%</td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </>
          )}
          {/* ================= POSTED CONTENT VIEW ================= */}
            {activeTab === "posted" && (
              <>
                <div className="dashboard-header">
                  <h1>Posted Content - {domain}</h1>
                </div>

                <div className="card" style={{ display: "flex" }}>

                  {/* LEFT SIDE - Outline */}
                  <div style={{ width: "30%", borderRight: "1px solid #ddd", padding: "10px" }}>
                    {Object.keys(groupedContent).map((week) => (
                      <div key={week}>
                        <div
                          style={{ fontWeight: "bold", cursor: "pointer", margin: "10px 0" }}
                          onClick={() =>
                            setOpenWeeks((prev) => ({
                              ...prev,
                              [week]: !prev[week],
                            }))
                          }
                        >
                          Week {week} {openWeeks[week] ? "▼" : "▶"}
                        </div>

                        {openWeeks[week] &&
                          groupedContent[week].map((lesson) => (
                            <div
                              key={lesson._id}
                              style={{
                                paddingLeft: "15px",
                                cursor: "pointer",
                                marginBottom: "5px",
                                color:
                                  selectedLesson?._id === lesson._id
                                    ? "#2563eb"
                                    : "#333",
                              }}
                              onClick={() => setSelectedLesson(lesson)}
                            >
                              Day {lesson.day}
                            </div>
                          ))}
                      </div>
                    ))}
                  </div>

                  {/* RIGHT SIDE - Lesson Viewer */}
                  <div style={{ width: "70%", padding: "20px" }}>
                    {!selectedLesson && <h3>Select a lesson to preview</h3>}

                    {selectedLesson && (
                      <>
                        <h2>
                          Week {selectedLesson.week} - Day {selectedLesson.day}
                        </h2>
                        <h3>{selectedLesson.title}</h3>

                        {selectedLesson.video && (
                          <video
                            controls
                            style={{ width: "100%", marginTop: "10px" }}
                            src={`http://localhost:5000/${selectedLesson.video.replace(
                              /\\/g,
                              "/"
                            )}`}
                          />
                        )}

                        {selectedLesson.pdf && (
                          <a
                            href={`http://localhost:5000/${selectedLesson.pdf.replace(
                              /\\/g,
                              "/"
                            )}`}
                            target="_blank"
                            rel="noreferrer"
                            style={{ display: "block", marginTop: "15px" }}
                          >
                            📄 View PDF
                          </a>
                        )}
                      </>
                    )}
                  </div>
                </div>
              </>
            )}
                    </div>
      </div>
    </>
  );
}