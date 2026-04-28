import Hero from "@/components/Hero";
import Badges from "@/components/Badges";
import HowItWorks from "@/components/HowItWorks";
import ForWhom from "@/components/ForWhom";
import Results from "@/components/Results";
import WhyItWorks from "@/components/WhyItWorks";
import IsItForMe from "@/components/IsItForMe";
import ContactSection from "@/components/ContactSection";
import Testimonials from "@/components/Testimonials";
import HowToJoin from "@/components/HowToJoin";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main>
      <Hero />
      <Badges />
      <HowItWorks />
      <ForWhom />
      <Results />
      <WhyItWorks />
      <IsItForMe />
      <ContactSection />
      <Testimonials />
      <HowToJoin />
      <Footer />
    </main>
  );
}
