import { formatEvent } from "../utils/formatters";
import { TYPE_STYLES, styles } from "../utils/styles";

export default function EventCard({ event, index }) {
  const formatted = formatEvent(event);
  const style = TYPE_STYLES[formatted.type];

  return (
    <div
      style={{
        ...styles.eventCard,
        background: style.bg,
        borderColor: style.dot,
        animationDelay: `${index * 40}ms`,
      }}
      className="event-card"
    >
      <div style={styles.eventLeft}>
        <span style={{ ...styles.eventDot, background: style.dot }} />
      </div>
      <div style={styles.eventBody}>
        <span style={{ ...styles.eventType, color: style.dot }}>{style.label}</span>
        <p style={styles.eventText}>{formatted.text}</p>
      </div>
    </div>
  );
}