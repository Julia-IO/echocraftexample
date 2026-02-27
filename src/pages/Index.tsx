import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Pillars } from "@/components/Pillars";
import { Pricing } from "@/components/Pricing";
import { FeatureComparison } from "@/components/FeatureComparison";
import { DownloadStrings } from "@/components/DownloadStrings";
import { CTA } from "@/components/CTA";
import { Footer } from "@/components/Footer";
import { useLocale } from "@/lib/localeContext";

const Index = () => {
  const { strings } = useLocale();
  return (
    <div className="min-h-screen bg-background">
      {/* SEO Meta */}
      <title>{strings.brand.name} - {strings.brand.tagline}</title>
      
      <Header />
      <main>
        <Hero />
        <Pillars />
        <Pricing />
        <FeatureComparison />
        <DownloadStrings />
        <CTA />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
