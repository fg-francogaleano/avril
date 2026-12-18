import { useEffect, useState } from "react";
import SectionHeader from "./SectionHeader";
import Reveal from "./Reveal";
import { EVENT } from "@/config/event";

const calc = () => {
    const diff = Math.max(0, EVENT.eventDate.getTime() - Date.now());
    return {
        done: diff === 0,
        d: Math.floor(diff / 86400000),
        h: Math.floor(diff / 3600000) % 24,
        m: Math.floor(diff / 60000) % 60,
        s: Math.floor(diff / 1000) % 60,
    };
};

const pad = (n) => String(n).padStart(2, "0");

function Unit({ value, label, testId }) {
    return (
        <div
            data-testid={testId}
            className="glass-card flex flex-col items-center justify-center rounded-2xl px-1 py-5 shadow-[0_24px_70px_rgba(4,8,26,0.5)] sm:py-7"
        >
            <span className="font-serif text-4xl font-medium tabular-nums text-white sm:text-5xl lg:text-6xl">
                {pad(value)}
            </span>
            <span className="mt-2 font-display text-[0.6rem] font-medium uppercase tracking-[0.25em] text-sky-300/90 sm:text-xs">
                {label}
            </span>
        </div>
    );
}

export default function Countdown() {
    const [t, setT] = useState(calc);

    useEffect(() => {
        const id = setInterval(() => setT(calc()), 1000);
        return () => clearInterval(id);
    }, []);

    return (
        <section
            id="cuenta-regresiva"
            data-testid="countdown-section"
            className="relative px-6 py-20 sm:py-24"
        >
            <SectionHeader eyebrow="Cuenta regresiva" title="Falta tan poco…" />

            <Reveal className="mx-auto mt-10 max-w-2xl">
                {t.done ? (
                    <p
                        data-testid="countdown-done"
                        className="glass-card rounded-3xl py-10 text-center font-serif text-3xl text-white"
                    >
                        ¡Es hoy! ¡Gracias por acompañarme!
                    </p>
                ) : (
                    <div className="grid grid-cols-4 gap-2.5 sm:gap-4">
                        <Unit value={t.d} label="Días" testId="countdown-days" />
                        <Unit value={t.h} label="Horas" testId="countdown-hours" />
                        <Unit value={t.m} label="Min" testId="countdown-minutes" />
                        <Unit value={t.s} label="Seg" testId="countdown-seconds" />
                    </div>
                )}
                <p className="mt-6 flex items-center justify-center gap-2 text-xs uppercase tracking-[0.25em] text-silver-faint">
                    <span
                        aria-hidden="true"
                        className="h-1.5 w-1.5 animate-pulse-dot rounded-full bg-starlight shadow-[0_0_30px_rgba(56,189,248,0.35)]"
                    />
                    Actualización en vivo
                </p>
            </Reveal>
        </section>
    );
}
