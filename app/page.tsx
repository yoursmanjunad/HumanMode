import { BentoGridThirdDemo } from "@/components/BentoGridDemo";
import FooterSection from "@/components/FooterSection";
import HeroSection from "@/components/HeroSection";
import ProblemSection from "@/components/ProblemSection";

export default function Home() {
  return (
    <>
      <HeroSection />
      <ProblemSection />
      <BentoGridThirdDemo />
      <FooterSection/>
    </>
  )
}
