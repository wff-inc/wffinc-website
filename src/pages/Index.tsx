import { Layout } from "@/components/layout/Layout";
import { HeroSection } from "@/components/home/HeroSection";
import { ConceptSection } from "@/components/home/ConceptSection";
import { BusinessSection } from "@/components/home/BusinessSection";
import { CTASection } from "@/components/home/CTASection";

const Index = () => {
  return (
    <Layout>
      <HeroSection />
      <ConceptSection />
      <BusinessSection />
      <CTASection />
    </Layout>
  );
};

export default Index;
