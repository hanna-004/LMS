import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

export default function Courses() {
  const navigate = useNavigate();
  const [courses, setCourses] = useState([]);

  useEffect(() => {
    const myCourses = JSON.parse(localStorage.getItem("myCourses")) || [];
    setCourses(myCourses);
  }, []);

  return (
    <div style={styles.container}>
      <h2>My Courses 📚</h2>

      {courses.length === 0 && (
        <p>No courses enrolled yet. Go to Buy Courses 🛒</p>
      )}

      <div style={styles.row}>
        {courses.map(course => (
          <div key={course.id} style={styles.card}>
            <h3>{course.title}</h3>
            <p><b>Instructor:</b> {course.instructor}</p>
            <p><b>Duration:</b> {course.duration}</p>
            <p><b>Progress:</b> {course.progress}%</p>

            <button
              style={styles.btn}
              onClick={() => navigate(`/player/${course.id}`)}
            >
              Continue Learning ▶
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

const styles = {
  container: {
    padding: "30px",
    background: "#f4f6f9",
    minHeight: "100vh"
  },
  row: {
    display: "flex",
    flexWrap: "wrap",
    gap: "20px"
  },
  card: {
    width: "300px",
    padding: "20px",
    background: "white",
    borderRadius: "12px",
    boxShadow: "0px 4px 10px rgba(0,0,0,0.1)"
  },
  btn: {
    marginTop: "10px",
    padding: "10px 18px",
    backgroundColor: "#007bff",
    color: "white",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer"
  }
};
