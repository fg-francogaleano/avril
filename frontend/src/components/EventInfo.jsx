import { AlarmClock, CalendarDays, CalendarPlus, Download, MapPin } from "lucide-react";
import SectionHeader from "./SectionHeader";
import Reveal from "./Reveal";
import { EVENT } from "@/config/event";
import { googleCalendarUrl, downloadIcs } from "@/utils/calendar";

const DETAILS = [
    { id: "fecha", label: "Fecha", icon: CalendarDays, value: EVENT.dateLabel },
    { id: "hora", label: "Hora", icon: AlarmClock, value: EVENT.timeLabel },
    {
        id: "lugar",
        label: "Lugar",
        icon: MapPin,
        value: EVENT.venueName,
    },
];

export default function EventInfo() {
    return (
        <section
            id="evento"
            data-testid="event-section"
            className="relative px-6 py-20 sm:py-24"
        >
            <SectionHeader eyebrow="El evento" title="¿Cuándo y dónde?" />

            <div className="mx-auto mt-12 flex max-w-md flex-col gap-4">
                {DETAILS.map(({ id, label, icon: Icon, value, extra }, index) => (
                    <Reveal key={id} delay={0.05 + index * 0.05}>
                        <div className="border border-skyglow/30 flex items-center gap-4 rounded-2xl p-4 shadow-[0_24px_70px_rgba(4,8,26,0.5)]">
                            <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-skyglow/10 text-sky-300">
                                <Icon className="h-6 w-6" aria-hidden="true" />
                            </span>
                            <div className="min-w-0">
                                <span className="font-display text-xs font-medium uppercase tracking-[0.25em] text-sky-300/90">
                                    {label}
                                </span>
                                <h3 className="font-serif text-base font-light leading-relaxed text-silver-muted">
                                    {value}
                                </h3>
                                {extra?.filter(Boolean).map((line) => (
                                    <p key={line} className="text-sm font-light text-silver-muted">
                                        {line}
                                    </p>
                                ))}
                            </div>
                        </div>
                    </Reveal>
                ))}
            </div>

            <Reveal delay={0.2} className="mx-auto mt-6 flex max-w-md flex-col items-center gap-5 text-center">
                <p className="font-light leading-relaxed text-silver">
                    Clickeá en el botón de abajo y encontrá las indicaciones para llegar, ¡nos vemos! 😉
                </p>
                <a
                    href={EVENT.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-testid="google-maps-button"
                    className="inline-flex w-full max-w-64 items-center justify-center gap-2.5 rounded-full bg-gradient-to-r from-sky-400 to-cyan-400 px-8 py-4 font-display text-sm font-semibold uppercase tracking-[0.18em] text-nocturne shadow-[0_0_30px_rgba(56,189,248,0.35)] transition hover:shadow-[0_0_70px_rgba(56,189,248,0.3)] active:scale-95"
                >
                    <MapPin className="h-5 w-5" aria-hidden="true" />
                    Cómo llegar
                </a>
            </Reveal>

            <Reveal delay={0.25} className="mx-auto mt-2 flex w-full flex-col items-center gap-4 text-center">
                <a
                    href={googleCalendarUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-testid="add-calendar-button"
                    className="font-display text-sm font-semibold uppercase tracking-[0.18em] inline-flex items-center justify-center gap-2.5 rounded-full border border-skyglow/40 px-6 py-3 text-sm font-medium text-sky-200 text-center transition-colors hover:bg-skyglow/10 active:scale-95 w-full max-w-64"
                >
                    <CalendarPlus className="h-4 w-4" aria-hidden="true" />
                    Agendar fecha
                </a>
                {/* <button
                    type="button"
                    onClick={downloadIcs}
                    data-testid="ics-download-button"
                    className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.2em] text-silver-faint underline-offset-4 transition-colors hover:text-starlight hover:underline"
                >
                    <Download className="h-3.5 w-3.5" aria-hidden="true" />
                    Apple u Outlook · descargar .ics
                </button> */}
            </Reveal>
        </section>
    );
}