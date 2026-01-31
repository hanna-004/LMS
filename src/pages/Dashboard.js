import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { FaBook, FaChartLine, FaCertificate, FaSignOutAlt, FaUserCircle } from "react-icons/fa";

function Dashboard() {

  const [courses, setCourses] = useState([]);

  useEffect(() => {
    const enrolled = JSON.parse(localStorage.getItem("myCourses")) || [];
    setCourses(enrolled);
  }, []);

  // Calculations
  const totalCourses = courses.length;

  const overallProgress =
    courses.length === 0
      ? 0
      : Math.round(
          courses.reduce((sum, c) => sum + c.progress, 0) / courses.length
        );

  const certificatesEarned = courses.filter(c => c.progress === 100).length;

  return (
    <div style={{ display: "flex", minHeight: "100vh", background: "#f4f6f9" }}>

      {/* SIDEBAR */}
      <div style={styles.sidebar}>
        <h2 style={{ marginBottom: "30px" }}>📚 My LMS</h2>

        <Link to="/dashboard" style={styles.link}>🏠 Dashboard</Link>
        <Link to="/courses" style={styles.link}><FaBook /> Courses</Link>
        <Link to="/progress" style={styles.link}><FaChartLine /> Progress</Link>
        <Link to="/certificates" style={styles.link}><FaCertificate /> Certificates</Link>
        <Link to="/buy" style={styles.link}>🛒 Buy Courses</Link>

        <Link to="/login" style={styles.logout}><FaSignOutAlt /> Logout</Link>
      </div>

      {/* MAIN AREA */}
      <div style={{ flex: 1 }}>

        {/* TOP NAVBAR */}
        <div style={styles.topbar}>
          <h3>Student Dashboard</h3>
          <div style={styles.profile}>
            <FaUserCircle size={30} />
            <span style={{ marginLeft: "10px" }}>Student</span>
          </div>
        </div>

        {/* CONTENT */}
        <div style={{ padding: "30px" }}>

          {/* STATS CARDS */}
          <div style={styles.cardsRow}>

            <div style={{ ...styles.card, background: "#4caf50" }}>
              <h2>{totalCourses}</h2>
              <p>Courses Enrolled</p>
            </div>

            <div style={{ ...styles.card, background: "#2196f3" }}>
              <h2>{overallProgress}%</h2>
              <p>Overall Progress</p>
            </div>

            <div style={{ ...styles.card, background: "#ff9800" }}>
              <h2>{certificatesEarned}</h2>
              <p>Certificates Earned</p>
            </div>

          </div>

          {/* MY COURSES */}
          <h2 style={{ marginTop: "40px" }}>📘 My Courses</h2>

          {courses.length === 0 ? (
            <p style={{ marginTop: "20px", color: "gray" }}>
              You have not enrolled in any courses yet.  
              Go to <b>Buy Courses</b> to start learning 🚀
            </p>
          ) : (
            <div style={styles.courseRow}>
              {courses.map(course => (
                <div key={course.id} style={styles.courseCard}>
                  <h3>{course.title}</h3>
                  <p>Progress: {course.progress}%</p>

                  <div style={styles.progressBar}>
                    <div
                      style={{
                        ...styles.progressFill,
                        width: `${course.progress}%`,
                        background:
                          course.progress === 100 ? "#ff9800" : "#4caf50"
                      }}
                    ></div>
                  </div>

                  {course.progress === 100 && (
                    <p style={{ color: "#ff9800", marginTop: "10px" }}>
                      🎉 Certificate Available
                    </p>
                  )}
                </div>
              ))}
            </div>
          )}

          {/* NOTIFICATIONS */}
          <h2 style={{ marginTop: "40px" }}>🔔 Notifications</h2>

          {certificatesEarned > 0 && (
            <div style={styles.notify}>
              🎉 Congratulations! You completed {certificatesEarned} course(s).
            </div>
          )}

          <div style={styles.notify}>
            📢 New courses added every week. Check Buy Courses!
          </div>

        </div>
      </div>
    </div>
  );
}

const styles = {
  sidebar: {
    width: "240px",
    background: "#1f2a40",
    color: "white",
    padding: "30px",
    display: "flex",
    flexDirection: "column"
  },
  link: {
    color: "white",
    textDecoration: "none",
    margin: "15px 0",
    fontSize: "16px",
    display: "flex",
    alignItems: "center",
    gap: "10px"
  },
  logout: {
    marginTop: "auto",
    color: "#ff5252",
    textDecoration: "none",
    fontSize: "16px",
    display: "flex",
    alignItems: "center",
    gap: "10px"
  },
  topbar: {
    height: "60px",
    background: "white",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "0 30px",
    boxShadow: "0 2px 6px rgba(0,0,0,0.1)"
  },
  profile: {
    display: "flex",
    alignItems: "center"
  },
  cardsRow: {
    display: "flex",
    gap: "20px"
  },
  card: {
    flex: 1,
    color: "white",
    padding: "20px",
    borderRadius: "10px",
    textAlign: "center",
    boxShadow: "0 4px 10px rgba(0,0,0,0.1)"
  },
  courseRow: {
    display: "flex",
    gap: "20px",
    marginTop: "20px"
  },
  courseCard: {
    background: "white",
    padding: "20px",
    borderRadius: "10px",
    flex: 1,
    boxShadow: "0 2px 8px rgba(0,0,0,0.1)"
  },
  progressBar: {
    width: "100%",
    height: "10px",
    background: "#ddd",
    borderRadius: "5px",
    marginTop: "10px"
  },
  progressFill: {
    height: "100%",
    borderRadius: "5px"
  },
  notify: {
    background: "white",
    padding: "15px",
    marginTop: "10px",
    borderRadius: "8px",
    boxShadow: "0 2px 6px rgba(0,0,0,0.1)"
  }
};

export default Dashboard;
