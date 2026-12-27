import SectionHeader from "./SectionHeader";
import Reveal from "./Reveal";
import { EVENT } from "@/config/event";

const BASE = "https://res.cloudinary.com/dexm7t5ty/image/upload/f_auto/q_auto/c_limit,w_900";

// layout: celular = 2 columnas, desde md = 4 columnas. position: ajusta el encuadre.
const PHOTOS = [
    { file: "v1798334509/avril_fav1my.jpg", layout: "row-span-2 md:col-span-2", position: "object-center" },
    { file: "v1798334507/avril1_hnjpxp.jpg", layout: "", position: "object-center" },
    { file: "v1798334506/avril2_auoosa.jpg", layout: "md:row-span-2", position: "object-center" },
    { file: "v1798285202/avril-open-graph_xbesr3.png", layout: "col-span-2 md:col-span-1", position: "object-center" },
    { file: "v1798334505/avril4_ngh5aq.webp", layout: "md:col-span-2", position: "object-center" },
    { file: "v1798334504/avril5_usnpcb.jpg", layout: "md:col-span-2", position: "object-center" },
];

export default function PhotoGallery() {
    return (
        <section id="galeria" data-testid="gallery-section" className="relative px-6 py-20 sm:py-24">
            <SectionHeader eyebrow="Galería" title="Momentos míos" />

            <div className="mx-auto mt-12 grid max-w-4xl auto-rows-[10rem] grid-cols-2 gap-3 sm:auto-rows-[13rem] sm:gap-4 md:grid-cols-4">
                {PHOTOS.map(({ file, layout, position }, index) => (
                    <Reveal key={file} delay={(index % 3) * 0.08} className={layout}>
                        <div className="group h-full overflow-hidden rounded-3xl border border-skyglow/30 shadow-[0_24px_70px_rgba(4,8,26,0.5)]">
                            <img
                                src={`${BASE}/${file}`}
                                alt={`Foto ${index + 1} de ${EVENT.name}`}
                                loading="lazy"
                                decoding="async"
                                className={`h-full w-full object-cover ${position} transition-transform duration-700 group-hover:scale-105 motion-reduce:transition-none`}
                            />
                        </div>
                    </Reveal>
                ))}
            </div>
        </section>
    );
}
