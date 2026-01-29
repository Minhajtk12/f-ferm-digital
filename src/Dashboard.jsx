import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function Dashboard() {
  const [departments, setDepartments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const navigate = useNavigate();

  useEffect(() => {
    fetchDepartments();
  }, []);

  const fetchDepartments = async () => {
    try {
      const token = localStorage.getItem("token");
      if (!token) {
        navigate("/");
        return;
      }

      const response = await fetch(
        "https://employee-react.onrender.com/emp/departments",
        { headers: { Authorization: token } }
      );

      if (!response.ok) throw new Error("Failed to fetch departments");

      const data = await response.json();
      setDepartments(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h1 style={styles.brand}>F-FERM DIGITAL LABS</h1>
        <button
          style={styles.logout}
          onClick={() => {
            localStorage.removeItem("token");
            navigate("/");
          }}
        >
          Logout
        </button>
      </div>

      <h2 style={styles.title}>Department Dashboard</h2>

      {loading && <p style={styles.info}>Loading departments...</p>}
      {error && <p style={styles.error}>{error}</p>}

      {!loading && !error && (
        <div style={styles.tableWrapper}>
          <table style={styles.table}>
            <thead>
              <tr>
                <th style={styles.th}>Department</th>
                <th style={styles.th}>Description</th>
                <th style={styles.th}>Created At</th>
              </tr>
            </thead>
            <tbody>
              {departments.map((dept) => (
                <tr key={dept._id} style={styles.tr}>
                  <td style={styles.td}>{dept.department}</td>
                  <td style={styles.td}>{dept.description}</td>
                  <td style={styles.td}>
                    {new Date(dept.createdAt).toLocaleDateString()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

const styles = {
  container: {
    minHeight: "100vh",
    padding: "40px",
    background: "linear-gradient(135deg, #667eea, #764ba2)",
    fontFamily: "Arial, sans-serif",
    color: "#fff",
  },
  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "30px",
  },
  brand: {
    fontSize: "28px",
    fontWeight: "700",
    letterSpacing: "1px",
    textShadow: "2px 2px 8px rgba(0,0,0,0.3)",
  },
  title: {
    fontSize: "22px",
    fontWeight: "600",
    marginBottom: "20px",
    color: "#f3f4f6",
  },
  logout: {
    padding: "10px 16px",
    background: "#ef4444",
    color: "#fff",
    fontWeight: "600",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    boxShadow: "0 5px 10px rgba(0,0,0,0.2)",
    transition: "0.3s",
  },
  logoutHover: {
    background: "#dc2626",
  },
  tableWrapper: {
    background: "rgba(255,255,255,0.15)",
    backdropFilter: "blur(15px)",
    WebkitBackdropFilter: "blur(15px)",
    borderRadius: "16px",
    overflow: "hidden",
    boxShadow: "0 20px 40px rgba(0,0,0,0.3)",
  },
  table: {
    width: "100%",
    borderCollapse: "collapse",
    color: "#fff",
  },
  th: {
    padding: "14px",
    background: "rgba(0,0,0,0.6)",
    fontSize: "14px",
    textTransform: "uppercase",
    letterSpacing: "0.05em",
    textAlign: "left",
  },
  tr: {
    transition: "background 0.3s",
  },
  td: {
    padding: "14px",
    borderBottom: "1px solid rgba(255,255,255,0.2)",
    fontSize: "14px",
  },
  error: {
    color: "#ffcccc",
    fontWeight: "600",
    marginBottom: "12px",
  },
  info: {
    color: "#e0e7ff",
    marginBottom: "12px",
  },
};

export default Dashboard;
