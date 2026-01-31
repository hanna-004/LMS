import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function BuyCourses() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const availableCourses = [
    {
      id: 1,
      title: "Advanced React",
      instructor: "Emma",
      duration: "12 Hours",
      price: 799,
      videoUrl: "https://www.youtube.com/embed/bMknfKXIFA8"
    },
    {
      id: 2,
      title: "Full Stack MERN",
      instructor: "David",
      duration: "20 Hours",
      price: 1299,
      videoUrl: "https://www.youtube.com/embed/7CqJlxBYj-M"
    },
    {
      id: 3,
      title: "Python for Beginners",
      instructor: "Sophia",
      duration: "15 Hours",
      price: 599,
      videoUrl: "https://www.youtube.com/embed/rfscVS0vtbw"
    },
    
  // 👉 NEW COURSES
   {    id: 4,
    title: "Java Programming Masterclass",
    instructor: "Arjun",
    duration: "18 Hours",
    price: 899,
    videoUrl: "https://www.youtube.com/embed/grEKMHGYyns"
  },
  {
    id: 5,
    title: "Web Design with HTML & CSS",
    instructor: "Neha",
    duration: "10 Hours",
    price: 499,
    videoUrl: "https://www.youtube.com/embed/mU6anWqZJcc"
  }
 ];


  function handlePayment(course) {
    const confirmPay = window.confirm(`Pay ₹${course.price} for ${course.title}?`);
    if (!confirmPay) return;

    setLoading(true);

    // Simulate payment delay
    setTimeout(() => {
      enrollCourse(course);
      setLoading(false);
    }, 2000);
  }

  function enrollCourse(course) {
    let myCourses = JSON.parse(localStorage.getItem("myCourses")) || [];

    const exists = myCourses.find(c => c.id === course.id);
    if (exists) {
      alert("⚠️ You already enrolled in this course!");
      return;
    }

    myCourses.push({ ...course, progress: 0, paid: true });

    localStorage.setItem("myCourses", JSON.stringify(myCourses));

    alert("🎉 Payment successful! Course enrolled.");
    navigate("/courses");
  }

  return (
    <div style={{ padding: "40px", background: "#f4f6f9", minHeight: "100vh" }}>
      <h2 style={{ marginBottom: "20px" }}>🛒 Buy New Courses</h2>

      {loading && <p>Processing payment... ⏳</p>}

      <div style={styles.row}>
        {availableCourses.map(course => (
          <div key={course.id} style={styles.card}>
            <h3>{course.title}</h3>
            <p><b>Instructor:</b> {course.instructor}</p>
            <p><b>Duration:</b> {course.duration}</p>
            <p><b>Price:</b> ₹{course.price}</p>

            <button
              style={styles.btn}
              onClick={() => handlePayment(course)}
              disabled={loading}
            >
              Buy Now 💳
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

const styles = {
  row: {
    display: "flex",
    gap: "20px",
    flexWrap: "wrap"
  },
  card: {
    width: "300px",
    padding: "20px",
    borderRadius: "12px",
    background: "white",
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
