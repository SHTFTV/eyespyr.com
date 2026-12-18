// Keep calendar dates independent of the browser's time zone and daylight saving.
export function reviewDate(due: string, days: number, now = new Date()): string | null {
  if (!/^\d{4}-\d\d-\d\d$/.test(due) || !Number.isInteger(days) || days < 1) return null;
  const date = new Date(due + "T00:00:00Z");
  if (!Number.isFinite(date.getTime()) || date.toISOString().slice(0, 10) !== due) return null;
  date.setUTCDate(date.getUTCDate() - days);
  const today = Date.UTC(now.getFullYear(), now.getMonth(), now.getDate());
  return date.getTime() < today ? null : date.toISOString().slice(0, 10);
}

// RFC 5545 folds content lines at 75 octets, including the continuation space.
function textLine(field: string, value: string) {
  const encoder = new TextEncoder();
  const escaped = value.replace(/[\r\n]+/g, " ").replace(/[\\,;]/g, "\\$&");
  let line = field + ":";
  let length = line.length;
  for (const char of escaped) {
    const bytes = encoder.encode(char).length;
    if (length + bytes > 75) {
      line += "\r\n ";
      length = 1;
    }
    line += char;
    length += bytes;
  }
  return line;
}

export function credentialCalendar(title: string, reason: string, due: string, days: number) {
  const now = new Date();
  const start = reviewDate(due, days, now);
  if (!start) return null;
  const stamp = now.toISOString().replace(/[-:]/g, "").replace(/\.\d+Z$/, "Z");
  return [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//EyeSpyR//Credential review//EN",
    "BEGIN:VEVENT",
    "UID:" + crypto.randomUUID() + "@eyespyr.com",
    "DTSTAMP:" + stamp,
    "DTSTART;VALUE=DATE:" + start.replace(/-/g, ""),
    "DURATION:P1D",
    "CLASS:PRIVATE",
    "TRANSP:TRANSPARENT",
    textLine("SUMMARY", "Review " + title + " for " + reason.toLowerCase()),
    textLine("DESCRIPTION", reason + " date: " + due + ". Check the current record with the issuer."),
    "END:VEVENT",
    "END:VCALENDAR",
    "",
  ].join("\r\n");
}
