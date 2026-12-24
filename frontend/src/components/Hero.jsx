import { motion, useReducedMotion } from "framer-motion";
import { EVENT } from "@/config/event";

export default function Hero() {
  const reduce = useReducedMotion();

  return (
    <section
      id="inicio"
      data-testid="hero-section"
      className="relative flex min-h-[100svh] items-center justify-center"
    >
      {/* Contenedor común: la foto, la capa y el texto comparten este espacio */}
      <div className="relative flex min-h-[100svh] w-full flex-col justify-end overflow-hidden sm:aspect-[2/3] sm:min-h-0 sm:w-[420px] lg:w-[480px]">
        {/* 1 y 2. Foto + capa oscura. La máscara desvanece ambas en el borde inferior */}
        <div
          className="absolute inset-0 [mask-image:linear-gradient(to_bottom,black_75%,transparent)] [-webkit-mask-image:linear-gradient(to_bottom,black_75%,transparent)]"
        >
          <motion.img
            initial={reduce ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.1 }}
            src={EVENT.heroImage}
            alt={EVENT.name}
            data-testid="hero-photo"
            className="h-full w-full object-cover object-top"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-nocturne via-nocturne/50 to-transparent"
          />
        </div>

        {/* 3. Texto: "relative" lo deja por encima de la foto y la capa */}
        <div className="relative flex flex-col items-center gap-2 px-6 pb-5 text-center sm:pb-10">
          <motion.span
            initial={reduce ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.2 }}
            className="font-display text-xs font-medium uppercase tracking-[0.35em] text-sky-300 sm:text-sm"
          >
            Mis 16 Años
          </motion.span>

          <motion.h1
            data-testid="hero-name"
            initial={reduce ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.35 }}
            className="font-serif text-6xl font-medium leading-none text-white text-glow sm:text-7xl"
          >
            {EVENT.name}
          </motion.h1>

          <motion.div
            initial={reduce ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.5 }}
            data-testid="hero-date-pill"
            className="my-3 flex items-center gap-2.5 border-y px-1 py-2.5 text-sm tracking-widest text-white"
          >
            {EVENT.dateLabel}
          </motion.div>

          <motion.p
            initial={reduce ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.65 }}
            className="max-w-md px-10 text-base font-light italic leading-relaxed text-white/90"
          >
            Este día es especial y no sería lo mismo sin vos.
          </motion.p>
        </div>
      </div>
    </section>
  );
}