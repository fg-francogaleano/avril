import { StarDivider } from "./SectionHeader";
import { EVENT } from "@/config/event";

export default function Footer() {
    return (
        <footer
            data-testid="footer"
            className="relative px-6 pb-36 pt-10 text-center sm:pb-40"
        >
            <StarDivider />
            <p className="mt-6 font-script text-3xl text-starlight">
                Con amor, {EVENT.name}
            </p>
            <p className="mt-2 text-xs uppercase tracking-[0.3em] text-silver-faint">
                {EVENT.shortDateLabel}
            </p>
        </footer>
    );
}
