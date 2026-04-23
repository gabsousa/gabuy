import CTASection from "./components/CTASection";
import EmotionalSection from "./components/EmotionalSection";
import FAQSection from "./components/FAQSection";
import FeaturesSection from "./components/FeaturesSection";
import HeroSection from "./components/HeroSection";
import HowItWorksSection from "./components/HowItWorksSection";
import ProductGridSection from "./components/ProductGridSection";
import ScreenshotsSection from "./components/ScreenshotsSection";
import LibooShell from "./LibooShell";
import PageMeta from "../../components/PageMeta";

function LibooPage() {
  return (
    <>
      <PageMeta
        title="Liboo"
        description="Sua biblioteca pessoal, bonita e organizada, com uma experiência premium de leitura dentro do ecossistema gabuy."
      />

      <LibooShell>
        <HeroSection />
        <FeaturesSection />
        <HowItWorksSection />
        <ScreenshotsSection />
        <EmotionalSection />
        <ProductGridSection />
        <FAQSection />
        <CTASection />
      </LibooShell>
    </>
  );
}

export default LibooPage;
