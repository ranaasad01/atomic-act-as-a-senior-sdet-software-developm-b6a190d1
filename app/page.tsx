export const dynamic = "force-dynamic";
import NavBar from "@/components/NavBar";
import HeroSection from "@/components/HeroSection";
import PipelineStepper from "@/components/PipelineStepper";
import FrameworksGrid from "@/components/FrameworksGrid";
import LiveTerminal from "@/components/LiveTerminal";
import CaseStudies from "@/components/CaseStudies";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <NavBar />
      <main id="main-content">
        <HeroSection />

        {/* Section divider */}
        <div className="h-px bg-gradient-to-r from-transparent via-[#334155] to-transparent" aria-hidden="true" />

        <PipelineStepper />

        <div className="h-px bg-gradient-to-r from-transparent via-[#334155] to-transparent" aria-hidden="true" />

        <FrameworksGrid />

        <div className="h-px bg-gradient-to-r from-transparent via-[#334155] to-transparent" aria-hidden="true" />

        <LiveTerminal />

        <div className="h-px bg-gradient-to-r from-transparent via-[#334155] to-transparent" aria-hidden="true" />

        <CaseStudies />

        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
