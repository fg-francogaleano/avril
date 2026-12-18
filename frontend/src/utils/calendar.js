import { EVENT } from "@/config/event";

const calendarLocation = `${EVENT.venueName}, ${EVENT.address}`;
const calendarParams = new URLSearchParams({
    action: "TEMPLATE",
    text: EVENT.title,
    dates: `${EVENT.startUTC}/${EVENT.endUTC}`,
    details: EVENT.description,
    location: calendarLocation,
    ctz: "America/Argentina/Buenos_Aires",
});

export const googleCalendarUrl = `https://calendar.google.com/calendar/render?${calendarParams}`;

function escapeCalendarText(value) {
    return value
        .replace(/\\/g, "\\\\")
        .replace(/\n/g, "\\n")
        .replace(/,/g, "\\,")
        .replace(/;/g, "\\;");
}

export function downloadIcs() {
    const lines = [
        "BEGIN:VCALENDAR",
        "VERSION:2.0",
        "PRODID:-//Invitacion Digital//ES",
        "CALSCALE:GREGORIAN",
        "METHOD:PUBLISH",
        "BEGIN:VEVENT",
        `UID:${EVENT.uid}`,
        `DTSTAMP:${new Date().toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "")}`,
        `DTSTART:${EVENT.startUTC}`,
        `DTEND:${EVENT.endUTC}`,
        `SUMMARY:${escapeCalendarText(EVENT.title)}`,
        `DESCRIPTION:${escapeCalendarText(EVENT.description)}`,
        `LOCATION:${escapeCalendarText(calendarLocation)}`,
        "END:VEVENT",
        "END:VCALENDAR",
    ];
    const file = new Blob([lines.join("\r\n")], {
        type: "text/calendar;charset=utf-8",
    });
    const url = URL.createObjectURL(file);
    const link = document.createElement("a");

    link.href = url;
    link.download = `invitacion-${EVENT.name.toLowerCase()}.ics`;
    link.click();
    URL.revokeObjectURL(url);
}
