import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";
import { toast } from "sonner";

export default function RsvpButton() {
    const handleClick = () =>
        toast("¡Gracias por querer acompañarme!", {
            description:
                "La confirmación de asistencia se habilitará muy pronto.",
        });

    return (
        <div className="pointer-events-none fixed inset-x-0 bottom-[calc(1.25rem+env(safe-area-inset-bottom))] z-50 flex justify-center px-6">
            <motion.button
                type="button"
                onClick={handleClick}
                data-testid="rsvp-floating-button"
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.1, duration: 0.7, ease: "easeOut" }}
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.95 }}
                className="pointer-events-auto relative inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-sky-400 to-cyan-400 px-8 py-4 font-display text-sm font-semibold uppercase tracking-[0.18em] text-nocturne shadow-[0_0_30px_rgba(56,189,248,0.35)] transition-shadow hover:shadow-[0_0_70px_rgba(56,189,248,0.3)]"
            >
                <span
                    aria-hidden="true"
                    className="absolute -inset-1 -z-10 rounded-full bg-skyglow/40 blur-lg"
                />
                <Sparkles className="h-4 w-4" />
                Confirmar asistencia
            </motion.button>
        </div>
    );
}
