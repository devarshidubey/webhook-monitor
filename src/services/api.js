const API_URL = import.meta.env.VITE_API_URL + "/events";

export const fetchWebhookEvents = async (lastTimestamp = null) => {
  const url = lastTimestamp
    ? `${API_URL}?after=${encodeURIComponent(lastTimestamp)}`
    : API_URL;

  const res = await fetch(url);
  if (!res.ok) throw new Error("Network error");
  const data = await res.json();
  return data.events || [];
};