import React from "react";
import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div style={{ textAlign: "center", marginTop: "80px" }}>
      <h1>📚 Welcome to Smart LMS</h1>
      <p>Learn Anything, Anytime, Anywhere</p>

      <Link to="/Courses">
        <button style={{ padding: "10px 20px", fontSize: "18px" }}>
          View Courses
        </button>
      </Link>
    </div>
  );
}
