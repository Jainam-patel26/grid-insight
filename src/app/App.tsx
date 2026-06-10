import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { TrustBar } from "./components/TrustBar";
import { ProblemSection } from "./components/ProblemSection";
import { PlatformOverview } from "./components/PlatformOverview";
import { ProductsSection } from "./components/ProductsSection";
import { IndustrySolutions } from "./components/IndustrySolutions";
import { ConsultingServices } from "./components/ConsultingServices";
import { CaseStudies } from "./components/CaseStudies";
import { ROICalculators } from "./components/ROICalculators";
import { WhyGridInsight } from "./components/WhyGridInsight";
import { Testimonials } from "./components/Testimonials";
import { FinalCTA } from "./components/FinalCTA";
import { Footer } from "./components/Footer";

export default function App() {
  return (
    <div className="bg-white min-h-screen">
      <Navbar />
      <Hero />
      <TrustBar />
      <ProblemSection />
      <PlatformOverview />
      <ProductsSection />
      <IndustrySolutions />
      <ConsultingServices />
      <CaseStudies />
      <ROICalculators />
      <WhyGridInsight />
      <Testimonials />
      <FinalCTA />
      <Footer />

      {/* Sticky CTA */}
      <div className="fixed bottom-6 right-6 z-40 flex flex-col gap-2 items-end">
        <a
          href="#demo"
          className="flex items-center gap-2 px-5 py-2.5 bg-[#0b1e3f] text-white rounded-xl shadow-xl shadow-[#0b1e3f]/25 hover:bg-[#1a3a6b] transition-all duration-200"
          style={{ fontWeight: 700, fontSize: "0.875rem" }}
        >
          Book Demo
        </a>
        <a
          href="#audit"
          className="flex items-center gap-2 px-4 py-2 bg-[#10b981] text-white rounded-xl shadow-lg shadow-[#10b981]/30 hover:bg-[#059669] transition-all duration-200"
          style={{ fontWeight: 600, fontSize: "0.8rem" }}
        >
          Free Bill Audit
        </a>
      </div>
    </div>
  );
}
