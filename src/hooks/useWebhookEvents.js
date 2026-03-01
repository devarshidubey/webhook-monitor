import { useState, useEffect, useRef } from "react";
import { fetchWebhookEvents } from "../services/api";

export function useWebhookEvents(pollInterval = 15000) {
  const [events, setEvents] = useState([]);
  const [lastFetch, setLastFetch] = useState(null);
  const [countdown, setCountdown] = useState(pollInterval / 1000);
  const [status, setStatus] = useState("idle");

  // Initialize to CURRENT time so we ignore all history
  const lastTimestamp = useRef(new Date().toISOString());

  const performFetch = async () => {
    setStatus("fetching");
    
    // CRITICAL: Clear the previous events immediately when the new cycle starts
    // This ensures old events "vanish" even before the network request finishes.
    setEvents([]); 

    try {
      const currentTime = new Date().toISOString();
      const incoming = await fetchWebhookEvents(lastTimestamp.current);

      // Replace state entirely with the new results (no appending)
      setEvents(incoming || []);
      
      // Update the anchor for the next 15-second window
      lastTimestamp.current = currentTime;
      setLastFetch(new Date());
      setStatus("idle");
    } catch (err) {
      setStatus("error");
    }
    setCountdown(pollInterval / 1000);
  };

  useEffect(() => {
    // We do NOT call performFetch() here. 
    // The first fetch will only happen after the first 15 seconds pass.

    const interval = setInterval(performFetch, pollInterval);

    const cdInterval = setInterval(() => {
      setCountdown((c) => (c <= 1 ? pollInterval / 1000 : c - 1));
    }, 1000);

    return () => {
      clearInterval(interval);
      clearInterval(cdInterval);
    };
  }, [pollInterval]);

  return { events, lastFetch, countdown, status };
}