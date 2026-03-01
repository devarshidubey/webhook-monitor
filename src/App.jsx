import { useWebhookEvents } from "./hooks/useWebhookEvents";
import EventCard from "./components/EventCard";
import { styles, TYPE_STYLES } from "./utils/styles";

export default function App() {
  const { events, lastFetch, countdown, status } = useWebhookEvents(15000);

  return (
    <div style={styles.root}>
      <div style={styles.grid} />
      <div style={styles.container}>
        {/* Header Section */}
        <header style={styles.header}>
          <div style={styles.headerLeft}>
            <div style={styles.logo}>
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" stroke="#4ade80" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
            <div>
              <h1 style={styles.title}>Webhook Monitor</h1>
              <p style={styles.subtitle}>actions-repo · live feed</p>
            </div>
          </div>
          <div style={styles.headerRight}>
            <div style={styles.statusPill}>
              <span style={{ ...styles.statusDot, background: status === "error" ? "#f87171" : status === "fetching" ? "#fbbf24" : "#4ade80" }} />
              <span style={styles.statusText}>
                {status === "error" ? "connection error" : status === "fetching" ? "fetching…" : `next in ${countdown}s`}
              </span>
            </div>
            {lastFetch && <span style={styles.lastFetch}>last updated {lastFetch.toLocaleTimeString()}</span>}
          </div>
        </header>

        {/* Legend */}
        <div style={styles.legend}>
          {Object.entries(TYPE_STYLES).filter(([k]) => k !== "UNKNOWN").map(([key, val]) => (
            <div key={key} style={styles.legendItem}>
              <span style={{ ...styles.legendDot, background: val.dot }} />
              <span style={styles.legendLabel}>{val.label}</span>
            </div>
          ))}
          <span style={styles.eventCount}>{events.length} event{events.length !== 1 ? "s" : ""}</span>
        </div>

        {/* Feed */}
        <div style={styles.feed}>
          {events.length === 0 ? (
            <div style={styles.empty}>
              <div style={styles.emptyIcon}>◎</div>
              <p style={styles.emptyText}>Waiting for events…</p>
              <p style={styles.emptyHint}>Push to your repo to see activity here.</p>
            </div>
          ) : (
            events.map((event, i) => <EventCard key={event.request_id} event={event} index={i} />)
          )}
        </div>
      </div>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500&family=Syne:wght@600;700&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        .event-card { animation: slideIn 0.3s ease both; }
        @keyframes slideIn {
          from { opacity: 0; transform: translateY(-8px); }
          to   { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </div>
  );
}