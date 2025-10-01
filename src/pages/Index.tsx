
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import LifestyleSection from "@/components/LifestyleSection";
import TrustIndicators from "@/components/TrustIndicators";
import FeaturesSection from "@/components/FeaturesSection";
import ConferenceSection from "@/components/ConferenceSection";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <Hero />
      <LifestyleSection />
      <TrustIndicators />
      <FeaturesSection />
      <ConferenceSection />
      <Footer />
    </div>
  );
};

export default Index;
