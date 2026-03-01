import { COLORS } from "../constants/theme";

export const Header = ({ status, countdown, lastFetch }) => {
  const getStatusColor = () => {
    if (status === "error") return "#f87171";
    if (status === "fetching") return "#fbbf24";
    return "#4ade80";
  };

  return (
    <header style={styles.header}>
      <div style={styles.headerLeft}>
        <div style={styles.logo}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
            <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" 
                  stroke="#4ade80" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </div>
        <div>
          <h1 style={styles.title}>Webhook Monitor</h1>
          <p style={styles.subtitle}>actions-repo · live feed</p>
        </div>
      </div>
      
      <div style={styles.headerRight}>
        <div style={styles.statusPill}>
          <span style={{ ...styles.statusDot, background: getStatusColor() }} />
          <span style={styles.statusText}>
            {status === "error" ? "connection error" : status === "fetching" ? "fetching…" : `next in ${countdown}s`}
          </span>
        </div>
        {lastFetch && (
          <span style={styles.lastFetch}>
            last updated {lastFetch.toLocaleTimeString()}
          </span>
        )}
      </div>
    </header>
  );
};

const styles = {
  header: { display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "32px", flexWrap: "wrap", gap: "16px" },
  headerLeft: { display: "flex", alignItems: "center", gap: "12px" },
  logo: { width: "40px", height: "40px", borderRadius: "10px", border: "1px solid rgba(74,222,128,0.3)", display: "flex", alignItems: "center", justifyContent: "center", background: "rgba(74,222,128,0.05)" },
  title: { fontSize: "20px", fontWeight: 700, color: "#f8fafc", letterSpacing: "-0.02em" },
  subtitle: { fontSize: "11px", color: "#64748b", marginTop: "2px" },
  headerRight: { display: "flex", flexDirection: "column", alignItems: "flex-end", gap: "6px" },
  statusPill: { display: "flex", alignItems: "center", gap: "6px", padding: "6px 12px", borderRadius: "999px", border: `1px solid ${COLORS.border}`, background: "rgba(255,255,255,0.03)" },
  statusDot: { width: "6px", height: "6px", borderRadius: "50%" },
  statusText: { fontSize: "11px", color: "#94a3b8" },
  lastFetch: { fontSize: "10px", color: "#475569" }
};