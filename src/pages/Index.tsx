import { Navigation } from "@/components/layout/Navigation";
import { HeroSection } from "@/components/home/HeroSection";
import { ShareProjectSection } from "@/components/home/ShareProjectSection";
import { ServicesSection } from "@/components/home/ServicesSection";
import { PaintersSection } from "@/components/home/PaintersSection";
import { CTASection } from "@/components/home/CTASection";

const Index = () => {
  return (
    <div className="min-h-screen bg-primary">
      <Navigation />
      <HeroSection />
      <ShareProjectSection />
      <ServicesSection />
      <PaintersSection />
      <CTASection />
    </div>
  );
};

export default Index;