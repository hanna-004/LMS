import React from "react";
import { useParams, useNavigate } from "react-router-dom";

export default function Player() {
  const { id } = useParams();
  const navigate = useNavigate();

  const myCourses = JSON.parse(localStorage.getItem("myCourses")) || [];
  const course = myCourses.find(c => String(c.id) === String(id));

  if (!course) {
    return (
      <div style={{ padding: "40px" }}>
        <h2>❌ Course not found</h2>
        <p>Please enroll first from Buy Courses.</p>
        <button onClick={() => navigate("/buy")} style={styles.backBtn}>
          Go to Buy Courses
        </button>
      </div>
    );
  }

  const markCompleted = () => {
    const updatedCourses = myCourses.map(c =>
      String(c.id) === String(id) ? { ...c, progress: 100 } : c
    );

    localStorage.setItem("myCourses", JSON.stringify(updatedCourses));
    alert("🎉 Course Completed!");
    navigate("/progress");
  };

  return (
    <div style={styles.container}>
      <h2>{course.title} 🎬</h2>
      <p><b>Instructor:</b> {course.instructor}</p>
      <p><b>Duration:</b> {course.duration}</p>

      <iframe
        width="900"
        height="500"
        src={course.videoUrl}
        title={course.title}
        frameBorder="0"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
        style={styles.video}
      ></iframe>

      <br />

      <button onClick={markCompleted} style={styles.completeBtn}>
        ✅ Mark as Completed
      </button>
    </div>
  );
}

const styles = {
  container: {
    padding: "30px",
    background: "#f4f6f9",
    minHeight: "100vh"
  },
  video: {
    borderRadius: "10px",
    marginTop: "20px",
    boxShadow: "0px 4px 12px rgba(0,0,0,0.2)"
  },
  completeBtn: {
    marginTop: "20px",
    padding: "12px 25px",
    backgroundColor: "#28a745",
    color: "white",
    border: "none",
    borderRadius: "6px",
    fontSize: "16px",
    cursor: "pointer"
  },
  backBtn: {
    padding: "10px 18px",
    backgroundColor: "#007bff",
    color: "white",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer"
  }
};
