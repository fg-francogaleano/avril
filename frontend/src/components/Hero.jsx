import { motion, useReducedMotion } from "framer-motion";
import { CalendarDays, ChevronDown } from "lucide-react";
import { EVENT } from "@/config/event";

export default function Hero() {
    const reduce = useReducedMotion();

    return (
        <section
            id="inicio"
            data-testid="hero-section"
            className="relative flex min-h-[100svh] flex-col items-center justify-center px-6 pb-20 pt-14 lg:px-16"
        >
            <div className="mx-auto flex w-full max-w-6xl flex-col items-center gap-12 lg:flex-row lg:items-center lg:justify-between lg:gap-16">
                <div className="order-1 flex max-w-xl flex-col items-center gap-5 text-center lg:order-none lg:items-start lg:text-left">
                    <motion.span
                        initial={reduce ? false : { opacity: 0, y: 14 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.9, delay: 0.2 }}
                        className="font-display text-xs font-medium uppercase tracking-[0.35em] text-sky-300/90 sm:text-sm"
                    >
                        Mis 16 Años
                    </motion.span>

                    <motion.h1
                        data-testid="hero-name"
                        initial={reduce ? false : { opacity: 0, y: 18 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 1, delay: 0.35 }}
                        className="font-serif text-6xl font-medium leading-none text-white text-glow sm:text-7xl lg:text-8xl"
                    >
                        {EVENT.name}
                    </motion.h1>

                    <motion.p
                        initial={reduce ? false : { opacity: 0, y: 18 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 1, delay: 0.5 }}
                        className="font-script text-3xl leading-snug text-starlight sm:text-4xl"
                    >
                        Una noche mágica bajo las estrellas
                    </motion.p>

                    <motion.p
                        initial={reduce ? false : { opacity: 0, y: 18 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 1, delay: 0.65 }}
                        className="max-w-md text-base font-light leading-relaxed text-silver-muted"
                    >
                        Hay momentos que se guardan para siempre en el
                        corazón, y esta noche no sería la misma sin vos. Te
                        invito a celebrar los 15 de este sueño que empieza.
                    </motion.p>

                    <motion.div
                        initial={reduce ? false : { opacity: 0, y: 18 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 1, delay: 0.8 }}
                        data-testid="hero-date-pill"
                        className="glass-card mt-1 flex items-center gap-2.5 rounded-full px-5 py-2.5 text-sm tracking-wide text-white"
                    >
                        <CalendarDays className="h-4 w-4 text-skyglow" />
                        {EVENT.dateLabel} · {EVENT.timeLabel}
                    </motion.div>
                </div>

                <motion.div
                    initial={reduce ? false : { opacity: 0, y: 26 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1.1, delay: 0.45 }}
                    className="relative order-none shrink-0"
                >
                    <div
                        aria-hidden="true"
                        className="absolute -inset-8 rounded-full bg-skyglow/15 blur-3xl"
                    />
                    <div className="relative rounded-t-[999px] rounded-b-[2rem] border border-white/20 bg-white/5 p-2 shadow-[0_0_50px_rgba(103,232,249,0.18)]">
                        <div className="relative overflow-hidden rounded-t-[999px] rounded-b-[1.6rem]">
                            <img
                                src={EVENT.heroImage}
                                alt={EVENT.name}
                                data-testid="hero-photo"
                                className="aspect-[2/3] w-64 object-cover object-top sm:w-72 lg:w-[380px]"
                            />
                            <div
                                aria-hidden="true"
                                className="absolute inset-x-0 bottom-0 h-1/4 bg-gradient-to-t from-nocturne/80 to-transparent"
                            />
                        </div>
                    </div>
                </motion.div>
            </div>

            {/* <motion.a
                href="#cuenta-regresiva"
                data-testid="scroll-cta"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.6, duration: 1 }}
                className="absolute bottom-28 left-1/2 flex -translate-x-1/2 flex-col items-center gap-1.5 text-silver-faint transition-colors hover:text-starlight"
            >
                <span className="text-[0.65rem] font-medium uppercase tracking-[0.3em]">
                    Deslizá
                </span>
                <ChevronDown className="h-5 w-5 animate-bounce-soft" />
            </motion.a> */}
        </section>
    );
}
