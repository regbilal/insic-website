import { AboutSection } from "@/components/AboutSection";
import { ClientsBand } from "@/components/ClientsBand";
import { CoachingSection } from "@/components/CoachingSection";
import { ContactSection } from "@/components/ContactSection";
import { DirectorSection } from "@/components/DirectorSection";
import { EcosystemSection } from "@/components/EcosystemSection";
import { FormationSection } from "@/components/FormationSection";
import { GallerySection } from "@/components/GallerySection";
import { HeroSection } from "@/components/HeroSection";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { StatsBar } from "@/components/StatsBar";
import { TestimonialsSection } from "@/components/TestimonialsSection";
import { WhatsAppFab } from "@/components/WhatsAppFab";

export default function Home() {
  return (
    <>
      <SiteHeader />
      <main>
        <HeroSection />
        <StatsBar />
        <AboutSection />
        <EcosystemSection />
        <ClientsBand />
        <DirectorSection />
        <FormationSection />
        <TestimonialsSection />
        <CoachingSection />
        <GallerySection />
        <ContactSection />
      </main>
      <SiteFooter />
      <WhatsAppFab />
    </>
  );
}