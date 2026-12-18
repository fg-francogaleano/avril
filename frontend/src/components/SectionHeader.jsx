import Reveal from "./Reveal";

const Star = ({ className }) => (
    <svg
        viewBox="0 0 24 24"
        fill="currentColor"
        aria-hidden="true"
        className={className}
    >
        <path d="M12 2 L14.4 9.6 L22 12 L14.4 14.4 L12 22 L9.6 14.4 L2 12 L9.6 9.6 Z" />
    </svg>
);

export function StarDivider() {
    return (
        <div className="flex items-center gap-3" aria-hidden="true">
            <span className="h-px w-12 bg-gradient-to-r from-transparent to-skyglow/50" />
            <Star className="h-3 w-3 text-skyglow/80" />
            <Star className="h-4.5 w-4.5 h-5 w-5 text-starlight drop-shadow-[0_0_8px_rgba(103,232,249,0.7)]" />
            <Star className="h-3 w-3 text-skyglow/80" />
            <span className="h-px w-12 bg-gradient-to-l from-transparent to-skyglow/50" />
        </div>
    );
}

export default function SectionHeader({ eyebrow, title }) {
    return (
        <Reveal className="mx-auto flex max-w-2xl flex-col items-center gap-3 px-6 text-center">
            <span className="font-display text-xs font-medium uppercase tracking-[0.3em] text-sky-300/90">
                {eyebrow}
            </span>
            <h2 className="font-serif text-3xl font-medium tracking-wide text-white sm:text-4xl">
                {title}
            </h2>
            <StarDivider />
        </Reveal>
    );
}
