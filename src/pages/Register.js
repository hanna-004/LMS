import React from "react";

function Register() {
  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Registered Successfully (Demo)");
  };

  return (
    <div style={styles.box}>
      <h2>Register</h2>
      <form onSubmit={handleSubmit}>
        <input type="text" placeholder="Name" style={styles.input} required />
        <input type="email" placeholder="Email" style={styles.input} required />
        <input type="password" placeholder="Password" style={styles.input} required />
        <button type="submit" style={styles.btn}>Register</button>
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
    background: "#27ae60",
    color: "white",
    border: "none",
    cursor: "pointer"
  }
};

export default Register
