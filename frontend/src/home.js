import React from "react";
import { Link } from "react-router-dom";

const Home = () => {
  return (
    <div style={styles.container}>
      <h1 style={styles.heading}>AI Healthcare System</h1>

      <img
        src="https://img.freepik.com/free-vector/healthcare-medical-background-with-hexagon-pattern_1017-26363.jpg"
        alt="Healthcare"
        style={styles.image}
      />

      <p style={styles.text}>
        Smart AI-powered healthcare platform for disease prediction,
        medical report analysis, and online hospital services.
      </p>

      {/* Link to Login Page */}
      <Link to="/login">
        <button style={styles.button}>Go to Login</button>
      </Link>
    </div>
  );
};

const styles = {
  container: {
    minHeight: "100vh",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    background: "#f4f8fb",
    padding: "20px"
  },
  heading: {
    fontSize: "36px",
    marginBottom: "20px",
    color: "#0b5ed7"
  },
  image: {
    width: "60%",
    maxWidth: "600px",
    borderRadius: "12px",
    boxShadow: "0px 4px 15px rgba(0,0,0,0.15)"
  },
  text: {
    marginTop: "20px",
    fontSize: "18px",
    color: "#333",
    textAlign: "center",
    maxWidth: "700px"
  },
  button: {
    marginTop: "30px",
    padding: "12px 25px",
    fontSize: "16px",
    borderRadius: "8px",
    border: "none",
    backgroundColor: "#0b5ed7",
    color: "#fff",
    cursor: "pointer",
    transition: "background 0.3s"
  }
};

export default Home;
