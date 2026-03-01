export const API_URL = "https://your-render-url.onrender.com/events";
export const POLL_INTERVAL = 15000;

export const TYPE_STYLES = {
  PUSH:         { dot: "#4ade80", label: "PUSH",         bg: "rgba(74,222,128,0.08)"  },
  PULL_REQUEST: { dot: "#60a5fa", label: "PULL REQUEST", bg: "rgba(96,165,250,0.08)"  },
  MERGE:        { dot: "#f472b6", label: "MERGE",        bg: "rgba(244,114,182,0.08)" },
  UNKNOWN:      { dot: "#9ca3af", label: "EVENT",        bg: "rgba(156,163,175,0.08)" },
};