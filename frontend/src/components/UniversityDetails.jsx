import { useLocation, useNavigate } from "react-router-dom";

function UniversityDetails() {
  const location = useLocation();
  const navigate = useNavigate();
  
 
  const { career = "Career", universities = [], aiData = {} } = location.state || {};

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <button 
          onClick={() => navigate(-1)} 
          style={styles.backButton}
        >
          ← Back to Recommendations
        </button>
        
        <h1 style={styles.title}> Universities for {career}</h1>
        <p style={styles.subtitle}>
          AI-suggested Pakistani universities based on your profile
        </p>
      </div>

      {universities.length === 0 ? (
        <div style={styles.noData}>
          <p>No university recommendations available.</p>
          <button 
            onClick={() => navigate(-1)}
            style={styles.backButton}
          >
            Go Back
          </button>
        </div>
      ) : (
        <div style={styles.universitiesContainer}>
          {universities.map((uni, index) => (
            <div key={index} style={styles.universityCard}>
              <div style={styles.uniHeader}>
                <span style={styles.rank}>#{index + 1}</span>
                <h3 style={styles.uniName}>{uni.name}</h3>
              </div>
              
              <div style={styles.details}>
                <div style={styles.detailRow}>
                  <span style={styles.label}>City:</span>
                  <span style={styles.value}>{uni.city}</span>
                </div>
                
                <div style={styles.detailRow}>
                  <span style={styles.label}>🎓 Program:</span>
                  <span style={styles.value}>{uni.program}</span>
                </div>
                
                <div style={styles.detailRow}>
                  <span style={styles.label}> Type:</span>
                  <span style={styles.value}>{uni.type || "University"}</span>
                </div>
                
                {uni.estimatedFee && (
                  <div style={styles.detailRow}>
                    <span style={styles.label}> Estimated Fee:</span>
                    <span style={styles.value}>{uni.estimatedFee}</span>
                  </div>
                )}
              </div>
              
              <button style={styles.websiteButton}>
                Visit Website →
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

const styles = {
  container: {
    minHeight: "100vh",
    background: "radial-gradient(circle at top, #0f172a, #020617)",
    color: "#e5e7eb",
    padding: "70px 50px",
    fontFamily: "'Inter', 'Segoe UI', sans-serif"
  },
  header: {
    textAlign: "center",
    marginBottom: "50px"
  },
  backButton: {
    background: "transparent",
    border: "1px solid #64748b",
    color: "#94a3b8",
    padding: "10px 20px",
    borderRadius: "8px",
    cursor: "pointer",
    marginBottom: "30px",
    fontSize: "14px"
  },
  title: {
    fontSize: "34px",
    color: "#60a5fa",
    marginBottom: "10px"
  },
  subtitle: {
    fontSize: "15px",
    color: "#94a3b8",
    maxWidth: "520px",
    margin: "0 auto"
  },
  universitiesContainer: {
    maxWidth: "1000px",
    margin: "0 auto",
    display: "grid",
    gap: "25px"
  },
  universityCard: {
    background: "linear-gradient(180deg, #0f172a, #020617)",
    padding: "30px",
    borderRadius: "22px",
    border: "1px solid rgba(96, 165, 250, 0.25)",
    boxShadow: "0 25px 50px rgba(2, 6, 23, 0.9)",
    transition: "all 0.35s ease"
  },
  uniHeader: {
    display: "flex",
    alignItems: "center",
    gap: "15px",
    marginBottom: "20px",
    borderBottom: "1px solid rgba(148, 163, 184, 0.2)",
    paddingBottom: "15px"
  },
  rank: {
    background: "linear-gradient(135deg, #60a5fa, #38bdf8)",
    color: "#020617",
    width: "40px",
    height: "40px",
    borderRadius: "50%",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontWeight: "bold",
    fontSize: "16px"
  },
  uniName: {
    color: "#7dd3fc",
    fontSize: "21px",
    margin: "0"
  },
  details: {
    marginBottom: "25px"
  },
  detailRow: {
    display: "flex",
    gap: "10px",
    marginBottom: "12px",
    alignItems: "center"
  },
  label: {
    color: "#94a3b8",
    fontWeight: "500",
    minWidth: "140px"
  },
  value: {
    color: "#e2e8f0"
  },
  websiteButton: {
    background: "transparent",
    border: "1.5px solid #10b981",
    color: "#10b981",
    padding: "10px 25px",
    borderRadius: "8px",
    cursor: "pointer",
    width: "100%",
    fontWeight: "500",
    fontSize: "14px",
    transition: "all 0.2s ease"
  },
  noData: {
    textAlign: "center",
    padding: "60px 20px",
    color: "#94a3b8"
  }
};

export default UniversityDetails;