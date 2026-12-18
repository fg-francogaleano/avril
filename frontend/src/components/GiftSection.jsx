import { useState } from "react";
import { Check, Copy, Gift } from "lucide-react";
import { toast } from "sonner";
import SectionHeader from "./SectionHeader";
import Reveal from "./Reveal";
import { EVENT } from "@/config/event";

export default function GiftSection() {
    const [copied, setCopied] = useState(false);

    const copyAlias = async () => {
        try {
            await navigator.clipboard.writeText(EVENT.alias);
        } catch {
            const ta = document.createElement("textarea");
            ta.value = EVENT.alias;
            document.body.appendChild(ta);
            ta.select();
            document.execCommand("copy");
            ta.remove();
        }
        setCopied(true);
        toast.success("¡Alias copiado!", {
            description: "Ya podés pegarlo en tu banca para hacer la transferencia.",
        });
        setTimeout(() => setCopied(false), 2500);
    };

    return (
        <section
            id="regalo"
            data-testid="gift-section"
            className="relative px-6 py-20 sm:py-24"
        >
            <SectionHeader eyebrow="Regalos" title="Tu presencia es mi regalo" />

            <Reveal delay={0.1} className="mx-auto mt-10 max-w-xl">
                <div className="glass-card rounded-3xl p-8 text-center shadow-[0_24px_70px_rgba(4,8,26,0.5)] sm:p-10">
                    <Gift
                        aria-hidden="true"
                        className="mx-auto h-7 w-7 text-starlight drop-shadow-[0_0_10px_rgba(103,232,249,0.6)]"
                    />
                    <p className="mt-5 text-base font-light leading-relaxed text-silver-muted">
                        Si deseás tener un detalle conmigo, podés hacerlo
                        mediante una transferencia. ¡Gracias por acompañarme
                        en esta noche tan especial!
                    </p>

                    <div className="mt-7 rounded-2xl border border-white/10 bg-white/5 p-5">
                        <span className="font-display text-[0.65rem] font-medium uppercase tracking-[0.3em] text-sky-300/90">
                            Alias bancario
                        </span>
                        <div className="mt-3 flex items-center justify-center gap-3">
                            <span
                                data-testid="alias-value"
                                className="font-mono text-base tracking-[0.14em] text-white sm:text-lg"
                            >
                                {EVENT.alias}
                            </span>
                            <button
                                type="button"
                                onClick={copyAlias}
                                data-testid="copy-alias-button"
                                aria-label="Copiar alias"
                                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gradient-to-r from-sky-400 to-cyan-400 text-nocturne shadow-[0_0_30px_rgba(56,189,248,0.35)] transition active:scale-90"
                            >
                                {copied ? (
                                    <Check className="h-4.5 w-4.5 h-5 w-5" />
                                ) : (
                                    <Copy className="h-4 w-4" />
                                )}
                            </button>
                        </div>
                        <p className="mt-4 text-sm font-light text-silver-muted">
                            Titular: {EVENT.fullName} · {EVENT.bank}
                        </p>
                    </div>
                </div>
            </Reveal>
        </section>
    );
}
