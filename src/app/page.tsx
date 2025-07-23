import Features from "@/components/Features";
import Footer from "@/components/Footer";
import LandingHero from "@/components/LandingHero";
import Navbar from "@/components/Navbar";
import Testimonials from "@/components/Testimonials";
import { GridBackground } from "@/components/ui/GridBackground";


export default function LandingPage() {
  return (
    <div style={{ position: "relative", minHeight: "100vh", zIndex: 1 }}>
      <GridBackground />
      <Navbar />
      <LandingHero />
      <Features />
      <Testimonials />
      <Footer />
    </div>
  );
}