import HeroSection from "./components/HeroSection";
import AppShowcase from "./components/AppShowcase";
import JourneySection from "./components/JourneySection";
import TestimonialsSection from "./components/TestimonialsSection";
import PricingSection from "./components/PricingSection";
import Footer from "./components/Footer";
import Navbar from "./components/Navbar";

export default function App() {
  return (
    <div className="min-h-screen bg-[#26262b]">
      <Navbar />

      <HeroSection />
      <AppShowcase />
      <JourneySection />
      <TestimonialsSection />
      <PricingSection />

      <Footer />
    </div>
  );
}
