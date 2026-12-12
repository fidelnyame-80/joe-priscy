import { coupleName, storageKey, venueDestination, wedding } from "../site-content";

function calendarDate(value: string) {
  return new Date(value).toISOString().replace(/[-:]/g, "").replace(/\.\d{3}Z$/, "Z");
}

function calendarText(value: string) {
  return value.replace(/\\/g, "\\\\").replace(/\r\n|\r|\n/g, "\\n").replace(/([,;])/g, "\\$1");
}

export function GET() {
  const startsAt = calendarDate(wedding.startsAt);
  const lines = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Wedding Website//Calendar//EN",
    "BEGIN:VEVENT",
    `UID:${calendarText(storageKey)}-${startsAt}@wedding-website`,
    `DTSTAMP:${calendarDate(new Date().toISOString())}`,
    `DTSTART:${startsAt}`,
    `DTEND:${calendarDate(wedding.endsAt)}`,
    `SUMMARY:${calendarText(`Wedding of ${coupleName}`)}`,
    ...(venueDestination ? [`LOCATION:${calendarText(venueDestination)}`] : []),
    "END:VEVENT",
    "END:VCALENDAR",
  ];

  return new Response(lines.join("\r\n") + "\r\n", {
    headers: {
      "Content-Type": "text/calendar; charset=utf-8",
      "Content-Disposition": 'attachment; filename="wedding.ics"',
    },
  });
}
