import { BentoGridThirdDemo } from "@/components/BentoGridDemo";
import HeroSection from "@/components/HeroSection";
import TextScrollDemo from "@/components/TextScroll";
import { WritingText } from "@/components/WritingText";

export default function Home() {
  return (
    <>
      <HeroSection />
      <TextScrollDemo />
      <WritingText text="This is a typing effect demo using React hooks!" />
      <BentoGridThirdDemo />
    </>
  )
}
