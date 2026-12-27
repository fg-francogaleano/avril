import "@/App.css";
import { Toaster } from "sonner";
import Starfield from "@/components/Starfield";
import Hero from "@/components/Hero";
import Countdown from "@/components/Countdown";
import EventInfo from "@/components/EventInfo";
import GiftSection from "@/components/GiftSection";
import Footer from "@/components/Footer";
import RsvpButton from "@/components/RsvpButton";
import PhotoGallery from "./components/PhotoGallery";
import DressCode from "./components/DressCode";

export default function App() {
    return (
        <div className="relative min-h-screen overflow-x-clip bg-nocturne text-silver">
            <Starfield />
            <div className="grain" aria-hidden="true" />
            <main className="relative z-10">
                <Hero />
                <Countdown />
                <EventInfo />
                <DressCode />
                <PhotoGallery />
                <GiftSection />
                <Footer />
            </main>
            {/* <RsvpButton /> */}
            <Toaster
                position="top-center"
                toastOptions={{
                    style: {
                        background: "rgba(27,37,81,0.95)",
                        border: "1px solid rgba(186,215,255,0.22)",
                        color: "#F8FAFC",
                    },
                }}
            />
        </div>
    );
}
