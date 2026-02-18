import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import SolutionsSection from "@/components/SolutionsSection";
import ScienceSection from "@/components/ScienceSection";
import SustainabilitySection from "@/components/SustainabilitySection";
import NewsSection from "@/components/NewsSection";
import CTASection from "@/components/CTASection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="overflow-x-hidden bg-white">
        <HeroSection />
        <AboutSection />
        <SolutionsSection />
        <ScienceSection />
        <SustainabilitySection />
        <NewsSection />
        <CTASection />
      </main>
      <Footer />
    </>
  );
}
