import { useRef, useState } from "react";
import { Check, Copy, Gift, X } from "lucide-react";
import SectionHeader from "./SectionHeader";
import Reveal from "./Reveal";
import { EVENT } from "@/config/event";

function CopyButton({ copied, onClick, label, testId }) {
  const Icon = copied ? Check : Copy;
  return (
    <button
      type="button"
      onClick={onClick}
      data-testid={testId}
      aria-label={`Copiar ${label}`}
      className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-gradient-to-r from-sky-400 to-cyan-400 px-3 py-1.5 text-xs font-semibold text-nocturne transition active:scale-95"
    >
      <Icon className="h-3.5 w-3.5" aria-hidden="true" />
      <span aria-live="polite">{copied ? "Copiado" : "Copiar"}</span>
    </button>
  );
}

export default function GiftSection() {
  const dialogRef = useRef(null);
  const [copied, setCopied] = useState(null);

  const openModal = () => dialogRef.current?.showModal();
  const closeModal = () => dialogRef.current?.close();

  const copy = async (key, value) => {
    try {
      await navigator.clipboard.writeText(value);
    } catch {
      // El textarea va dentro del diálogo: fuera de él no se puede seleccionar
      const ta = document.createElement("textarea");
      ta.value = value;
      dialogRef.current.appendChild(ta);
      ta.select();
      const ok = document.execCommand("copy");
      ta.remove();
      if (!ok) return;
    }
    setCopied(key);
    setTimeout(() => setCopied(null), 2500);
  };

  return (
    <section
      id="regalo"
      data-testid="gift-section"
      className="relative px-6 py-20 sm:py-24"
    >
      <SectionHeader eyebrow="Regalos" title="Un aporte especial para su próxima etapa" />

      <Reveal delay={0.1} className="mx-auto mt-10 max-w-xl">
        <div className="p-8 text-center sm:p-10">
          <Gift
            aria-hidden="true"
            className="mx-auto h-7 w-7 text-starlight drop-shadow-[0_0_10px_rgba(103,232,249,0.6)]"
          />
          <p className="mt-5 text-base font-light leading-relaxed text-silver-muted">
            El mejor regalo es que vengas, pero si deseás regalarme algo, podés
            colaborar con mis sueños y anhelos✨ ¡Muchas gracias!
          </p>

          <button
            type="button"
            onClick={openModal}
            data-testid="open-gift-modal-button"
            aria-haspopup="dialog"
            className="mt-7 rounded-full bg-gradient-to-r from-sky-400 to-cyan-400 px-9 py-4 font-display text-sm font-semibold uppercase tracking-[0.18em] text-nocturne shadow-[0_0_30px_rgba(56,189,248,0.35)] transition hover:shadow-[0_0_70px_rgba(56,189,248,0.3)] active:scale-95"
          >
            Hacer un regalo
          </button>
        </div>
      </Reveal>

      <dialog
        ref={dialogRef}
        data-testid="gift-modal"
        aria-labelledby="gift-modal-title"
        onClick={(e) => e.target === e.currentTarget && closeModal()}
        className="m-auto max-h-[85dvh] w-[calc(100%-2rem)] max-w-md overflow-y-auto rounded-2xl border border-skyglow/30 bg-nocturne p-0 text-left text-white backdrop:bg-black/70 backdrop:backdrop-blur-sm"
      >
        <div className="relative p-6">
          <button
            type="button"
            onClick={closeModal}
            data-testid="close-gift-modal-button"
            aria-label="Cerrar"
            className="absolute right-3 top-3 flex h-10 w-10 items-center justify-center rounded-full text-silver transition-colors hover:bg-skyglow/10"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>

          <h3 id="gift-modal-title" className="pr-10 font-serif text-2xl text-sky-200">
            Datos bancarios
          </h3>

          <div className="mt-4 space-y-3 text-sm font-light text-silver">
            <p>Nombre del titular: Lorena Beatriz Ledesma</p>
            {EVENT.cbu && (
              <div className="flex flex-wrap items-center gap-2">
                <span>
                  CBU: <span className="break-all font-mono text-white">{EVENT.cbu}</span>
                </span>
                <CopyButton
                  label="CBU"
                  testId="copy-cbu-button"
                  copied={copied === "cbu"}
                  onClick={() => copy("cbu", EVENT.cbu)}
                />
              </div>
            )}
            <div className="flex flex-wrap items-center gap-2">
              <span>
                Alias:{" "}
                <span data-testid="alias-value" className="break-all font-mono text-white">
                  {EVENT.alias}
                </span>
              </span>
              <CopyButton
                label="alias"
                testId="copy-alias-button"
                copied={copied === "alias"}
                onClick={() => copy("alias", EVENT.alias)}
              />
            </div>
            {EVENT.dni && <p>DNI: {EVENT.dni}</p>}
            <p>{EVENT.bank}</p>
          </div>

          {/* <h3 className="mt-7 font-serif text-2xl text-sky-200">Buzón de regalos</h3>
          <p className="mt-3 text-sm font-light leading-relaxed text-silver">
            Si deseás hacer tu regalo personalmente, el día del evento habrá un
            buzón para dejar obsequios.
          </p> */}
        </div>
      </dialog>
    </section>
  );
}