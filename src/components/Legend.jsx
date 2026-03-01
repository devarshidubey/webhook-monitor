import { TYPE_STYLES } from "../constants/theme";

export const Legend = ({ count }) => {
  return (
    <div style={styles.legend}>
      {Object.entries(TYPE_STYLES)
        .filter(([key]) => key !== "UNKNOWN")
        .map(([key, val]) => (
          <div key={key} style={styles.legendItem}>
            <span style={{ ...styles.legendDot, background: val.dot }} />
            <span style={styles.legendLabel}>{val.label}</span>
          </div>
        ))}
      <span style={styles.eventCount}>{count} event{count !== 1 ? "s" : ""}</span>
    </div>
  );
};

const styles = {
  legend: { display: "flex", alignItems: "center", gap: "16px", marginBottom: "20px", padding: "12px 16px", borderRadius: "8px", border: "1px solid rgba(255,255,255,0.06)", background: "rgba(255,255,255,0.02)", flexWrap: "wrap" },
  legendItem: { display: "flex", alignItems: "center", gap: "6px" },
  legendDot: { width: "8px", height: "8px", borderRadius: "50%" },
  legendLabel: { fontSize: "10px", color: "#64748b", letterSpacing: "0.08em" },
  eventCount: { marginLeft: "auto", fontSize: "10px", color: "#475569" }
};