import { EventCard } from "./EventCard";

export const Feed = ({ events }) => {
  if (events.length === 0) {
    return (
      <div style={styles.empty}>
        <div style={styles.emptyIcon}>◎</div>
        <p style={styles.emptyText}>Waiting for events…</p>
        <p style={styles.emptyHint}>Push to your repo or open a pull request to see activity here.</p>
      </div>
    );
  }

  return (
    <div style={styles.feed}>
      {events.map((event, i) => (
        <EventCard key={event.request_id} event={event} index={i} />
      ))}
    </div>
  );
};

const styles = {
  feed: { display: "flex", flexDirection: "column", gap: "8px" },
  empty: { textAlign: "center", padding: "80px 24px", border: "1px dashed rgba(255,255,255,0.08)", borderRadius: "12px" },
  emptyIcon: { fontSize: "32px", color: "#334155", marginBottom: "16px" },
  emptyText: { fontSize: "14px", color: "#475569", marginBottom: "8px" },
  emptyHint: { fontSize: "12px", color: "#334155", maxWidth: "300px", margin: "0 auto", lineHeight: "1.6" }
};