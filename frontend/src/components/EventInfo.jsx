import { CalendarPlus, Download, MapPin } from "lucide-react";
import SectionHeader from "./SectionHeader";
import Reveal from "./Reveal";
import { EVENT } from "@/config/event";
import { googleCalendarUrl, downloadIcs } from "@/utils/calendar";

export default function EventInfo() {
    return (
        <section
            id="evento"
            data-testid="event-section"
            className="relative px-6 py-20 sm:py-24"
        >
            <SectionHeader eyebrow="El evento" title="¿Cuándo y dónde?" />

            <div className="mx-auto mt-12 grid max-w-3xl gap-5 md:grid-cols-2">
                <Reveal delay={0.05}>
                    <div className="glass-card flex h-full flex-col gap-3 rounded-3xl p-7 shadow-[0_24px_70px_rgba(4,8,26,0.5)]">
                        <span className="font-display text-xs font-medium uppercase tracking-[0.3em] text-sky-300/90">
                            ¿Cuándo?
                        </span>
                        <h3 className="font-serif text-2xl font-medium text-white">
                            {EVENT.dateLabel}
                        </h3>
                        <p className="font-serif text-xl text-starlight">
                            {EVENT.timeLabel}
                        </p>
                        {/* <p className="mt-auto text-sm font-light text-silver-muted">
                            Recepción desde las 20:00 hs
                        </p> */}
                    </div>
                </Reveal>

                <Reveal delay={0.15}>
                    <div className="glass-card flex h-full flex-col gap-3 rounded-3xl p-7 shadow-[0_24px_70px_rgba(4,8,26,0.5)]">
                        <span className="font-display text-xs font-medium uppercase tracking-[0.3em] text-sky-300/90">
                            ¿Dónde?
                        </span>
                        <h3 className="font-serif text-2xl font-medium text-white">
                            {EVENT.venueName}
                        </h3>
                        <p className="text-sm text-silver">{EVENT.venuePlace}</p>
                        <p className="mt-auto text-sm font-light text-silver-muted">
                            {EVENT.address}
                        </p>
                        <a
                            href={EVENT.mapsUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            data-testid="google-maps-button"
                            className="mt-4 inline-flex w-fit items-center gap-2 rounded-full border border-skyglow/40 px-5 py-2.5 text-sm font-medium text-sky-200 transition-colors hover:bg-skyglow/10 active:scale-95"
                        >
                            <MapPin className="h-4 w-4" />
                            Abrir en Google Maps
                        </a>
                    </div>
                </Reveal>
            </div>

            <Reveal delay={0.2} className="mx-auto mt-12 flex max-w-3xl flex-col items-center gap-4">
                <a
                    href={googleCalendarUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-testid="add-calendar-button"
                    className="inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-sky-400 to-cyan-400 px-9 py-4 font-display text-sm font-semibold uppercase tracking-[0.18em] text-nocturne shadow-[0_0_30px_rgba(56,189,248,0.35)] transition hover:shadow-[0_0_70px_rgba(56,189,248,0.3)] active:scale-95"
                >
                    <CalendarPlus className="h-4.5 w-4.5 h-5 w-5" />
                    Agendar fecha
                </a>
                <button
                    type="button"
                    onClick={downloadIcs}
                    data-testid="ics-download-button"
                    className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.2em] text-silver-faint underline-offset-4 transition-colors hover:text-starlight hover:underline"
                >
                    <Download className="h-3.5 w-3.5" />
                    Apple u Outlook · descargar .ics
                </button>
            </Reveal>
        </section>
    );
}
