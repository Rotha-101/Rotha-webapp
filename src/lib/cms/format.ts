// Display helpers for admin screens. Pure.

export function formatBytes(bytes: number): string {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

// Fixed locale and time zone, so the server render and the editor's browser
// can never disagree (no hydration mismatch) and every editor reads the same
// timestamps. ICT (Asia/Phnom_Penh) is Chea Rotha's zone.
const DATE_TIME = new Intl.DateTimeFormat("en-GB", {
  dateStyle: "medium",
  timeStyle: "short",
  timeZone: "Asia/Phnom_Penh",
});

export function formatDateTime(iso: string | Date): string {
  return `${DATE_TIME.format(new Date(iso))} ICT`;
}

export function formatAuditTimestamp(iso: string | Date): string {
  const d = new Date(iso);
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())} ${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}`;
}

const EDITORIAL_DATE = new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "numeric",
  year: "numeric",
  timeZone: "Asia/Phnom_Penh",
});

export function formatEditorialDate(iso: string | Date): string {
  return EDITORIAL_DATE.format(new Date(iso));
}
