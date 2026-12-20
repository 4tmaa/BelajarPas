import Footer from "@/components/Footer";
import HeroSection from "@/components/HeroSection";
import LandingSections from "@/components/LandingSections";

export default function HomePage() {
  return (
    <>
      <main id="main-content">
        <HeroSection />
        <LandingSections />
      </main>
      <Footer />
    </>
  );
}
