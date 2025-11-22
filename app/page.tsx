import { Header } from "@/components/header"
import { HeroSection } from "@/components/hero-section"
import { SocialProofNumbers } from "@/components/social-proof-numbers"
import { ProblemSection } from "@/components/problem-section"
import { SolutionSection } from "@/components/solution-section"
import { TrafficSection } from "@/components/traffic-section"
import { PricingSection } from "@/components/pricing-section"
import { TestimonialsSection } from "@/components/testimonials-section"
import { CasesSection } from "@/components/cases-section"
import { AuthoritySection } from "@/components/authority-section"
import { FinalCTASection } from "@/components/final-cta-section"
import { Footer } from "@/components/footer"
import { WhatsAppFloat } from "@/components/whatsapp-float"

export default function Home() {
  return (
    <>
      <Header />
      <main className="min-h-screen bg-black">
        <HeroSection />
        <SocialProofNumbers />
        <ProblemSection />
        <SolutionSection />
        <TrafficSection />
        <PricingSection />
        <TestimonialsSection />
        <CasesSection />
        <AuthoritySection />
        <FinalCTASection />
      </main>
      <Footer />
      <WhatsAppFloat />
    </>
  )
}
