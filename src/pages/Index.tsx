import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import VisualStory from "@/components/VisualStory";
import HowItWorks from "@/components/HowItWorks";
import Pricing from "@/components/Pricing";
import WhyUs from "@/components/WhyUs";
import FinalCTA from "@/components/FinalCTA";
import Footer from "@/components/Footer";

export default function Index() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      <Hero />
      <VisualStory />
      <HowItWorks />
      <Pricing />
      <WhyUs />
      <FinalCTA />
      <Footer />
    </div>
  );
}
