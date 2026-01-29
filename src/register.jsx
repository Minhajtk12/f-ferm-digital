import { useState } from "react";
import { Link } from "react-router-dom";

function Register() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log({ name, email, password });
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h1 style={styles.brand}>F-FERM DIGITAL LABS</h1>
        <form onSubmit={handleSubmit} style={styles.form}>
          <h2 style={styles.title}>Join Us</h2>
          <p style={styles.subtitle}>Create your account</p>

          <input
            type="text"
            placeholder="Full Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            style={styles.input}
          />

          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            style={styles.input}
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            style={styles.input}
          />

          <button type="submit" style={styles.button}>
            Create Account
          </button>

          <p style={styles.footer}>
            Already have an account?{" "}
            <Link to="/" style={styles.link}>
              Login
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
}

const styles = {
  container: {
    height: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background:
      "linear-gradient(135deg, #667eea, #764ba2, #6b5b95)",
    fontFamily: "Arial, sans-serif",
  },
  card: {
    width: "400px",
    padding: "40px",
    borderRadius: "20px",
    background: "rgba(255, 255, 255, 0.15)",
    backdropFilter: "blur(18px)",
    WebkitBackdropFilter: "blur(18px)",
    boxShadow: "0 25px 50px rgba(0,0,0,0.25)",
    textAlign: "center",
  },
  brand: {
    fontSize: "28px",
    fontWeight: "700",
    marginBottom: "24px",
    color: "#fff",
    letterSpacing: "1.5px",
    textShadow: "2px 2px 6px rgba(0,0,0,0.3)",
  },
  form: {
    display: "flex",
    flexDirection: "column",
  },
  title: {
    fontSize: "22px",
    fontWeight: "600",
    marginBottom: "8px",
    color: "#fff",
  },
  subtitle: {
    fontSize: "14px",
    color: "rgba(255,255,255,0.8)",
    marginBottom: "20px",
  },
  input: {
    width: "100%",
    padding: "14px",
    marginBottom: "18px",
    borderRadius: "10px",
    border: "none",
    background: "rgba(255,255,255,0.3)",
    color: "#fff",
    fontSize: "14px",
    outline: "none",
    backdropFilter: "blur(8px)",
    WebkitBackdropFilter: "blur(8px)",
  },
  button: {
    width: "100%",
    padding: "14px",
    background: "#ff7f50",
    color: "#fff",
    fontSize: "16px",
    fontWeight: "600",
    border: "none",
    borderRadius: "12px",
    cursor: "pointer",
    transition: "all 0.3s",
    marginBottom: "12px",
  },
  footer: {
    fontSize: "14px",
    color: "rgba(255,255,255,0.85)",
  },
  link: {
    color: "#ff7f50",
    fontWeight: "600",
    textDecoration: "none",
    marginLeft: "4px",
  },
};

export default Register;
