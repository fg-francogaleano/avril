import { Shirt, Waves } from "lucide-react";
import SectionHeader from "./SectionHeader";
import Reveal from "./Reveal";

const LOOKS = [
    {
        id: "elegante",
        icon: Shirt,
        title: "Elegante y fresco",
        text: "Para los momentos especiales y las fotos: un look elegante, con telas livianas para disfrutar el día.",
    },
    {
        id: "pileta",
        icon: Waves,
        title: "Modo pileta",
        text: "Traé tu malla, toalla, ojotas y protector solar para refrescarte y pasarla genial.",
    },
];

export default function DressCode() {
    return (
        <section id="vestimenta" data-testid="dress-code-section" className="relative px-6 py-20 sm:py-24">
            <SectionHeader eyebrow="Código de vestimenta" title="¿Qué me pongo?" />

            <div className="mx-auto mt-12 grid max-w-3xl gap-5 md:grid-cols-2">
                {LOOKS.map(({ id, icon: Icon, title, text }, index) => (
                    <Reveal key={id} delay={0.05 + index * 0.1}>
                        <div className="border border-skyglow/30 flex h-full flex-col items-center gap-4 rounded-3xl p-7 text-center shadow-[0_24px_70px_rgba(4,8,26,0.5)]">
                            <span className="flex h-14 w-14 items-center justify-center rounded-full bg-skyglow/10 text-sky-300">
                                <Icon className="h-6 w-6" aria-hidden="true" />
                            </span>
                            <h3 className="font-serif text-2xl font-medium text-white">{title}</h3>
                            <p className="text-sm font-light leading-relaxed text-silver">{text}</p>
                        </div>
                    </Reveal>
                ))}
            </div>

            <Reveal delay={0.25} className="mx-auto mt-8 max-w-xl text-center">
                <p className="font-light leading-relaxed text-silver-muted">
                    Traé una muda de cada una y disfrutá el día a tu ritmo ✨
                </p>
            </Reveal>
        </section>
    );
}
