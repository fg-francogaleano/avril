import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import SectionHeader from "./SectionHeader";
import Reveal from "./Reveal";
import { EVENT } from "@/config/event";

const CLOUD = "https://res.cloudinary.com/dexm7t5ty/image/upload";
const url = (transform, file) => `${CLOUD}/${transform}/${file}`;

// c_limit nunca recorta ni agranda: la foto se ve entera
const fullUrl = (file, size) => url(`f_auto,q_auto/c_limit,w_${size},h_${size}`, file);
const previewUrl = (file) => url("f_auto,q_30/c_limit,w_60/e_blur:200", file);

// layout: celular = 2 columnas, desde md = 4 columnas. position: ajusta el encuadre.
const PHOTOS = [
    { file: "v1798334509/avril_fav1my.jpg", layout: "row-span-2 md:col-span-2", position: "object-center" },
    { file: "v1798334507/avril1_hnjpxp.jpg", layout: "", position: "object-center" },
    { file: "v1798334506/avril2_auoosa.jpg", layout: "md:row-span-2", position: "object-center" },
    { file: "v1798285202/avril-open-graph_xbesr3.png", layout: "col-span-2 md:col-span-1", position: "object-center" },
    { file: "v1798334505/avril4_ngh5aq.webp", layout: "md:col-span-2", position: "object-center" },
    { file: "v1798334504/avril5_usnpcb.jpg", layout: "md:col-span-2", position: "object-center" },
];

const navButton =
    "absolute z-10 flex h-11 w-11 items-center justify-center rounded-full border border-skyglow/30 bg-black/50 text-white transition active:scale-90";

function LightboxImage({ file, alt }) {
    const [loaded, setLoaded] = useState(false);
    return (
        <div className="relative h-full w-full">
            {!loaded && (
                <img src={previewUrl(file)} alt="" aria-hidden="true" className="absolute inset-0 h-full w-full object-contain blur-md" />
            )}
            <img
                src={fullUrl(file, 1200)}
                srcSet={[800, 1200, 2000].map((s) => `${fullUrl(file, s)} ${s}w`).join(", ")}
                sizes="100vw"
                alt={alt}
                onLoad={() => setLoaded(true)}
                className={`absolute inset-0 h-full w-full object-contain transition-opacity duration-300 ${loaded ? "opacity-100" : "opacity-0"}`}
            />
        </div>
    );
}

export default function PhotoGallery() {
    const dialogRef = useRef(null);
    const touchX = useRef(null);
    const [active, setActive] = useState(null);
    const isOpen = active !== null;

    const open = (index) => {
        setActive(index);
        dialogRef.current?.showModal();
    };
    const close = () => dialogRef.current?.close();
    const move = (step) =>
        setActive((i) => (i === null ? i : (i + step + PHOTOS.length) % PHOTOS.length));

    // Bloquea el scroll de la página mientras el visor está abierto
    useEffect(() => {
        if (!isOpen) return;
        const previous = document.documentElement.style.overflow;
        document.documentElement.style.overflow = "hidden";
        return () => {
            document.documentElement.style.overflow = previous;
        };
    }, [isOpen]);

    const onKeyDown = (e) => {
        if (e.key === "ArrowLeft") move(-1);
        if (e.key === "ArrowRight") move(1);
    };

    const onTouchEnd = (e) => {
        if (touchX.current === null) return;
        const diff = e.changedTouches[0].clientX - touchX.current;
        if (Math.abs(diff) > 50) move(diff > 0 ? -1 : 1);
        touchX.current = null;
    };

    return (
        <section id="galeria" data-testid="gallery-section" className="relative px-6 py-20 sm:py-24">
            <SectionHeader eyebrow="Galería" title="Momentos míos" />

            <div className="mx-auto mt-12 grid max-w-4xl auto-rows-[10rem] grid-cols-2 gap-3 sm:auto-rows-[13rem] sm:gap-4 md:grid-cols-4">
                {PHOTOS.map(({ file, layout, position }, index) => (
                    <Reveal key={file} delay={(index % 3) * 0.08} className={layout}>
                        <button
                            type="button"
                            onClick={() => open(index)}
                            aria-label={`Ampliar foto ${index + 1}`}
                            aria-haspopup="dialog"
                            className="group block h-full w-full cursor-zoom-in overflow-hidden rounded-3xl border border-skyglow/30 shadow-[0_24px_70px_rgba(4,8,26,0.5)]"
                        >
                            <img
                                src={url("f_auto,q_auto/c_limit,w_900", file)}
                                alt={`Foto ${index + 1} de ${EVENT.name}`}
                                loading="lazy"
                                decoding="async"
                                className={`h-full w-full object-cover ${position} transition-transform duration-700 group-hover:scale-105 motion-reduce:transition-none`}
                            />
                        </button>
                    </Reveal>
                ))}
            </div>

            <dialog
                ref={dialogRef}
                data-testid="gallery-lightbox"
                aria-label="Visor de fotos"
                onClose={() => setActive(null)}
                onKeyDown={onKeyDown}
                className="m-0 h-dvh max-h-none w-screen max-w-none overflow-hidden bg-nocturne p-0 text-white backdrop:bg-black"
            >
                {isOpen && (
                    <div
                        className="relative h-full w-full px-2 py-16"
                        onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
                        onTouchEnd={onTouchEnd}
                    >
                        <button type="button" onClick={close} aria-label="Cerrar" className={`${navButton} right-3 top-3`}>
                            <X className="h-5 w-5" aria-hidden="true" />
                        </button>

                        <LightboxImage
                            key={PHOTOS[active].file}
                            file={PHOTOS[active].file}
                            alt={`Foto ${active + 1} de ${EVENT.name}`}
                        />

                        <button type="button" onClick={() => move(-1)} aria-label="Foto anterior" className={`${navButton} left-3 top-1/2 -translate-y-1/2`}>
                            <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                        </button>
                        <button type="button" onClick={() => move(1)} aria-label="Foto siguiente" className={`${navButton} right-3 top-1/2 -translate-y-1/2`}>
                            <ChevronRight className="h-5 w-5" aria-hidden="true" />
                        </button>

                        <p className="absolute inset-x-0 bottom-5 text-center text-sm text-silver" aria-live="polite">
                            {active + 1} / {PHOTOS.length}
                        </p>
                    </div>
                )}
            </dialog>
        </section>
    );
}