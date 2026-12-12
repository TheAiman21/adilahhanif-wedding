import { Hero } from "@/components/wedding/Hero";
import { Invitation } from "@/components/wedding/Invitation";
import { EventDetails } from "@/components/wedding/EventDetails";
import { Countdown } from "@/components/wedding/Countdown";
import { ContactList } from "@/components/wedding/ContactList";
import { Footer } from "@/components/wedding/Footer";
import { ShareButton } from "@/components/wedding/ShareButton";
import { LanguageSwitcher } from "@/components/wedding/LanguageSwitcher";
import { FloralDivider } from "@/components/wedding/FloralDecor";

export default function Home() {
  return (
    <main className="min-h-screen bg-wedding-bg font-sans selection:bg-wedding-gold/20 selection:text-wedding-gold">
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
      
      {/* Floating Elements */}
      <LanguageSwitcher />
      <ShareButton />
      
      {/* Global Background Decorations */}
      <div className="fixed inset-0 pointer-events-none z-0 opacity-[0.03]">
        <div className="absolute top-0 left-0 w-full h-full bg-[url('/botanical-pattern.svg')] bg-repeat opacity-10" />
      </div>
    </main>
  );
}
