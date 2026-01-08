import Navigation from "@/components/navigation";
import HeroSection from "@/components/hero-section";
import FeaturedDestinations from "@/components/featured-destinations";
import TourPackages from "@/components/tour-packages";
import CulturalSection from "@/components/cultural-section";
import TravelTips from "@/components/travel-tips";
import ContactSection from "@/components/contact-section";
import Footer from "@/components/footer";
import Chatbot from "@/components/chatbot";

export default function Home() {
  return (
    <div className="min-h-screen bg-ethiopian-cream">
      <Navigation />
      <HeroSection />
      <FeaturedDestinations />
      <TourPackages />
      <CulturalSection />
      <TravelTips />
      <ContactSection />
      <Footer />
      <Chatbot />
    </div>
  );
}
