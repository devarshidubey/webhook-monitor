// Use environment variables for URLs so you don't leak production URLs in Git
export const API_URL = import.meta.env.VITE_API_URL || "https://your-render-url.onrender.com/events";

// Timing constants
export const POLL_INTERVAL = 15000;
export const COUNTDOWN_STEP = 1000;

// Feature flags or other settings
export const ENABLE_ANIMATIONS = true;