import React from "react";
import { useNavigate } from "react-router-dom";

function Login() {
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Login Successful (Demo)");
    navigate("/dashboard");
  };

  return (
    <div style={styles.box}>
      <h2>Login</h2>
      <form onSubmit={handleSubmit}>
        <input type="email" placeholder="Email" style={styles.input} required />
        <input type="password" placeholder="Password" style={styles.input} required />
        <button type="submit" style={styles.btn}>Login</button>
      </form>
    </div>
  );
}

const styles = {
  box: {
    width: "300px",
    margin: "100px auto",
    padding: "20px",
    border: "1px solid #ccc",
    borderRadius: "10px",
    textAlign: "center"
  },
  input: {
    width: "90%",
    padding: "10px",
    margin: "10px 0"
  },
  btn: {
    padding: "10px 20px",
    background: "#2980b9",
    color: "white",
    border: "none",
    cursor: "pointer"
  }
};

export default Login;
