import { Hero } from "@/components/wedding/Hero";
import { Invitation } from "@/components/wedding/Invitation";
import { EventDetails } from "@/components/wedding/EventDetails";
import { Countdown } from "@/components/wedding/Countdown";
import { ContactList } from "@/components/wedding/ContactList";
import { Footer } from "@/components/wedding/Footer";
import { ShareButton } from "@/components/wedding/ShareButton";
import { LanguageSwitcher } from "@/components/wedding/LanguageSwitcher";
import { MusicPlayer } from "@/components/wedding/MusicPlayer";
import { FloralDivider } from "@/components/wedding/FloralDecor";

export default function Home() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-wedding-bg font-sans selection:bg-wedding-gold/20 selection:text-wedding-gold">
      <div className="pointer-events-none fixed inset-0 z-0 opacity-[0.018]">
        <div className="h-full w-full bg-[url('/botanical-pattern.svg')] bg-repeat" />
      </div>

      <div className="relative z-10">
        <Hero />
        <FloralDivider />
        <Invitation />
        <FloralDivider />
        <EventDetails />
        <FloralDivider />
        <Countdown />
        <FloralDivider />
        <ContactList />
        <Footer />
      </div>

      <LanguageSwitcher />
      <ShareButton />
      <MusicPlayer />
    </main>
  );
}
