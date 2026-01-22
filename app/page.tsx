import {
  HeroSection,
  ProblemSection,
  SolutionSection,
  HowItWorksSection,
  FeaturesSection,
  ExampleResult,
  FinalCTA,
  Footer,
} from '@/components/landing';

// SSG 렌더링을 위한 설정 (정적 콘텐츠)
export const dynamic = 'force-static';

export default function LandingPage() {
  return (
    <main className="bg-cream-white min-h-screen">
      <HeroSection />
      <ProblemSection />
      <SolutionSection />
      <HowItWorksSection />
      <FeaturesSection />
      <ExampleResult />
      <FinalCTA />
      <Footer />
    </main>
  );
}
