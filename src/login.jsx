import { useState } from "react";
import { useNavigate } from "react-router-dom";

const BASE_URL = "https://employee-react.onrender.com/emp";

function Login() {
  const navigate = useNavigate();

  const [isRegister, setIsRegister] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const url = isRegister
        ? `${BASE_URL}/register`
        : `${BASE_URL}/login`;

      const body = isRegister
        ? { name, email, password }
        : { email, password };

      const res = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });

      const data = await res.json();

      if (!res.ok) throw new Error(data.message || "Something went wrong");

      if (data.token) {
        localStorage.setItem("token", data.token);
        navigate("/dashboard");
      } else {
        alert("Registration successful! Please login.");
        setIsRegister(false);
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h1 style={styles.brand}>F-FERM DIGITAL LAB</h1>
        <form onSubmit={handleSubmit} style={styles.form}>
          <h2 style={styles.title}>
            {isRegister ? "Create Account" : "Welcome Back"}
          </h2>

          {error && <p style={styles.error}>{error}</p>}

          {isRegister && (
            <input
              type="text"
              placeholder="Full Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              style={styles.input}
            />
          )}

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

          <button type="submit" style={styles.button} disabled={loading}>
            {loading ? "Please wait..." : isRegister ? "Register" : "Login"}
          </button>

          <p style={styles.footer}>
            {isRegister
              ? "Already have an account?"
              : "Don’t have an account?"}{" "}
            <span
              style={styles.link}
              onClick={() => setIsRegister(!isRegister)}
            >
              {isRegister ? "Login" : "Register"}
            </span>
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
    background: "linear-gradient(135deg, #667eea, #764ba2)",
    fontFamily: "Arial, sans-serif",
  },
  card: {
    width: "400px",
    padding: "40px",
    background: "#94bac2",
    borderRadius: "16px",
    boxShadow: "0 20px 40px rgba(0,0,0,0.2)",
    textAlign: "center",
  },
  brand: {
    fontSize: "24px",
    fontWeight: "700",
    marginBottom: "20px",
    color: "#333",
    letterSpacing: "1px",
  },
  form: {
    display: "flex",
    flexDirection: "column",
  },
  title: {
    marginBottom: "20px",
    fontSize: "22px",
    fontWeight: "600",
    color: "#444",
  },
  input: {
    width: "100%",
    padding: "14px",
    marginBottom: "16px",
    borderRadius: "8px",
    border: "1px solid #b18b8b",
    fontSize: "14px",
    outline: "none",
    transition: "all 0.2s",
  },
  button: {
    width: "100%",
    padding: "14px",
    background: "#667eea",
    color: "#fafdff",
    fontSize: "16px",
    fontWeight: "600",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    transition: "0.3s",
    marginBottom: "12px",
  },
  buttonHover: {
    background: "#556cd6",
  },
  footer: {
    fontSize: "14px",
    color: "#555",
  },
  link: {
    color: "#667eea",
    cursor: "pointer",
    fontWeight: "600",
    marginLeft: "4px",
  },
  error: {
    color: "red",
    marginBottom: "12px",
    fontSize: "14px",
  },
};

export default Login;
