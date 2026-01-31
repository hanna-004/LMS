import React, { useEffect, useState } from "react";

export default function Progress() {
  const [courses, setCourses] = useState([]);

  useEffect(() => {
    const myCourses = JSON.parse(localStorage.getItem("myCourses")) || [];
    setCourses(myCourses);
  }, []);

  return (
    <div style={{ padding: "30px", background: "#f4f6f9", minHeight: "100vh" }}>
      <h2>📊 My Progress</h2>

      {courses.length === 0 && (
        <p>No courses enrolled yet. Please enroll first.</p>
      )}

      {courses.map(course => (
        <div key={course.id} style={styles.card}>
          <h3>{course.title}</h3>
          <p><b>Instructor:</b> {course.instructor}</p>

          <div style={styles.barBg}>
            <div
              style={{
                ...styles.barFill,
                width: `${course.progress || 0}%`
              }}
            ></div>
          </div>

          <p>{course.progress || 0}% Completed</p>
        </div>
      ))}
    </div>
  );
}

const styles = {
  card: {
    width: "100%",
    maxWidth: "500px",
    padding: "20px",
    marginBottom: "20px",
    background: "white",
    borderRadius: "12px",
    boxShadow: "0px 4px 10px rgba(0,0,0,0.1)"
  },
  barBg: {
    width: "100%",
    height: "15px",
    background: "#ddd",
    borderRadius: "10px",
    marginTop: "10px"
  },
  barFill: {
    height: "15px",
    background: "#28a745",
    borderRadius: "10px"
  }
};
