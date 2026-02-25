import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import ContextSection from "@/components/ContextSection";
import CicloSection from "@/components/CicloSection";
import GovernancaSection from "@/components/GovernancaSection";
import CtaSection from "@/components/CtaSection";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <HeroSection />
      <ContextSection />
      <CicloSection />
      <GovernancaSection />
      <CtaSection />
      <Footer />
    </div>
  );
};

export default Index;
