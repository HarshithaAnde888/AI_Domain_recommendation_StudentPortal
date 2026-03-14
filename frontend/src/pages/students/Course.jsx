import { useEffect, useState, useMemo } from "react";
import { useLocation } from "react-router-dom";
import axios from "axios";
import Navbar from "../../components/Navbar";
import "../../styles/course.css";

export default function Course() {
  const location = useLocation();
  const domain = location.state?.domain;

  const [content, setContent] = useState([]);
  const [selectedItem, setSelectedItem] = useState(null);
  const [openWeeks, setOpenWeeks] = useState({});
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [completedLessons, setCompletedLessons] = useState([]);

  // ✅ Get logged in user
  const user = JSON.parse(localStorage.getItem("user"));

  // ✅ Fetch Course Content
  useEffect(() => {
    if (!domain) return;

    const fetchContent = async () => {
      const res = await axios.get(
        `http://localhost:5000/api/content/by-domain/${domain}`
      );

      // Sort properly (week → day)
      const sorted = res.data.sort(
        (a, b) => a.week - b.week || a.day - b.day
      );

      setContent(sorted);
    };

    fetchContent();
  }, [domain]);

  // ✅ Fetch Progress After Login
  useEffect(() => {
    if (!user?._id || !domain) return;

    const fetchProgress = async () => {
      const res = await axios.get(
        `http://localhost:5000/api/progress/student/${user._id}/${domain}`
      );

      setCompletedLessons(res.data.completedLessons || []);
    };

    fetchProgress();
  }, [user?._id, domain]);

  // ✅ Group By Week
  const groupedByWeek = useMemo(() => {
    return content.reduce((acc, item) => {
      if (!acc[item.week]) acc[item.week] = [];
      acc[item.week].push(item);
      return acc;
    }, {});
  }, [content]);

  const toggleWeek = (week) => {
    setOpenWeeks((prev) => ({
      ...prev,
      [week]: !prev[week],
    }));
  };

  // ✅ Lock Logic (Corrected Global Order)
  const isLocked = (itemIndex) => {
    if (itemIndex === 0) return false;

    const previousLesson = content[itemIndex - 1];
    return !completedLessons.includes(previousLesson?._id);
  };

  // ✅ Mark Lesson Complete
  const markCompleted = async (lessonId) => {
    if (completedLessons.includes(lessonId)) return;

    try {
      await axios.post("http://localhost:5000/api/progress/complete", {
        userId: user._id,
        lessonId,
        domain,
      });

      setCompletedLessons((prev) => [...prev, lessonId]);
    } catch (err) {
      console.error("Error updating progress", err);
    }
  };

  // ✅ Progress %
  const progress =
    content.length > 0
      ? (completedLessons.length / content.length) * 100
      : 0;

  // ✅ Safety
  if (!user) {
    return <div>Please login again</div>;
  }

  return (
    <>
      <Navbar />

      <div className="course-container">
        {/* Overlay for mobile */}
        {sidebarOpen && (
          <div
            className="overlay"
            onClick={() => setSidebarOpen(false)}
          ></div>
        )}

        {/* Sidebar */}
        <div className={`sidebar ${sidebarOpen ? "open" : ""}`}>
          <h3 className="domain-title">Course Outline</h3>

          {Object.keys(groupedByWeek).map((week) => (
            <div key={week}>
              <div
                className="week-title"
                onClick={() => toggleWeek(week)}
              >
                Week {week}
                <span>{openWeeks[week] ? "▼" : "▶"}</span>
              </div>

              {openWeeks[week] &&
                groupedByWeek[week].map((item) => {
                  const globalIndex = content.findIndex(
                    (c) => c._id === item._id
                  );

                  const locked = isLocked(globalIndex);

                  return (
                    <div
                      key={item._id}
                      className={`lesson-item ${
                        selectedItem?._id === item._id
                          ? "active"
                          : ""
                      } ${locked ? "locked" : ""}`}
                      onClick={() =>
                        !locked && setSelectedItem(item)
                      }
                    >
                      {completedLessons.includes(item._id)
                        ? "✅"
                        : locked
                        ? "🔒"
                        : "▶"}{" "}
                      Day {item.day}
                    </div>
                  );
                })}
            </div>
          ))}
        </div>

        {/* Main Content */}
        <div className="main-content">
          <div
            className="hamburger"
            onClick={() => setSidebarOpen(!sidebarOpen)}
          >
            ☰
          </div>

          <h2>{domain}</h2>

          {/* Progress Bar */}
          <div className="progress-bar">
            <div
              className="progress-fill"
              style={{ width: `${progress}%` }}
            ></div>
          </div>
          <p>{Math.round(progress)}% Completed</p>

          {!selectedItem && (
            <h3>Select a lesson from sidebar</h3>
          )}

          {selectedItem && (
            <div className="lesson-content">
              <h2>
                Week {selectedItem.week} - Day{" "}
                {selectedItem.day}
              </h2>
              <h3>{selectedItem.title}</h3>

              {selectedItem.video && (
                <div className="video-wrapper">
                  <video
                    controls
                    className="responsive-video"
                    onEnded={() =>
                      markCompleted(selectedItem._id)
                    }
                    src={`http://localhost:5000/${selectedItem.video.replace(
                      /\\/g,
                      "/"
                    )}`}
                  />
                </div>
              )}

              {selectedItem.pdf && (
                <a
                  className="pdf-link"
                  href={`http://localhost:5000/${selectedItem.pdf.replace(
                    /\\/g,
                    "/"
                  )}`}
                  target="_blank"
                  rel="noreferrer"
                >
                  📄 View PDF
                </a>
              )}
            </div>
          )}
        </div>
      </div>
    </>
  );
}