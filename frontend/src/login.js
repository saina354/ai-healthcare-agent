import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

const Login = () => {
  const [name, setName] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();

    // Save logged in user to localStorage
    localStorage.setItem("user", JSON.stringify({ name }));

    // Redirect to dashboard
    navigate("/dashboard");
  };

  return (
    <div style={styles.container}>
      <h1 style={styles.heading}>Login to AI Healthcare</h1>

      <form style={styles.form} onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          style={styles.input}
          required
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          style={styles.input}
          required
        />
        <button type="submit" style={styles.button}>Login</button>
      </form>

      <Link to="/">
        <button style={styles.backButton}>Back to Home</button>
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
    marginBottom: "30px",
    color: "#0b5ed7",
    textAlign: "center"
  },
  form: {
    display: "flex",
    flexDirection: "column",
    width: "300px",
    gap: "20px"
  },
  input: {
    padding: "12px",
    fontSize: "16px",
    borderRadius: "8px",
    border: "1px solid #ccc",
    outline: "none",
    boxShadow: "0px 2px 5px rgba(0,0,0,0.1)"
  },
  button: {
    padding: "12px",
    fontSize: "16px",
    borderRadius: "8px",
    border: "none",
    backgroundColor: "#0b5ed7",
    color: "#fff",
    cursor: "pointer",
    transition: "background 0.3s"
  },
  backButton: {
    marginTop: "20px",
    padding: "10px",
    fontSize: "14px",
    borderRadius: "8px",
    border: "none",
    backgroundColor: "#6c757d",
    color: "#fff",
    cursor: "pointer"
  }
};

export default Login;
