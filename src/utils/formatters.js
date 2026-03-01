export function formatTimestamp(ts) {
  const date = new Date(ts);
  const day = date.getUTCDate();
  const suffix =
    day % 10 === 1 && day !== 11
      ? "st"
      : day % 10 === 2 && day !== 12
      ? "nd"
      : day % 10 === 3 && day !== 13
      ? "rd"
      : "th";
  const month = date.toLocaleString("en-US", { month: "long", timeZone: "UTC" });
  const year = date.getUTCFullYear();
  const hours = date.getUTCHours();
  const minutes = String(date.getUTCMinutes()).padStart(2, "0");
  const ampm = hours >= 12 ? "PM" : "AM";
  const hour12 = hours % 12 === 0 ? 12 : hours % 12;
  return `${day}${suffix} ${month} ${year} - ${hour12}:${minutes} ${ampm} UTC`;
}

export function formatEvent(event) {
  const { author, action, from_branch, to_branch, timestamp } = event;
  const ts = formatTimestamp(timestamp);
  if (action === "PUSH")
    return { text: `"${author}" pushed to "${to_branch}" on ${ts}`, type: "PUSH" };
  if (action === "PULL_REQUEST")
    return { text: `"${author}" submitted a pull request from "${from_branch}" to "${to_branch}" on ${ts}`, type: "PULL_REQUEST" };
  if (action === "MERGE")
    return { text: `"${author}" merged branch "${from_branch}" to "${to_branch}" on ${ts}`, type: "MERGE" };
  return { text: `Unknown event`, type: "UNKNOWN" };
}