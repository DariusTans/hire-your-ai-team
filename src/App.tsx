import { Navbar } from "./components/layout/Navbar";
import { Footer } from "./components/layout/Footer";
import { Hero } from "./features/hero/Hero";
import { HeroMarquee } from "./features/hero/HeroMarquee";
import { HowItWorks } from "./features/how-it-works/HowItWorks";
import { TeamSection } from "./features/team/TeamSection";
import { LeaderboardSection } from "./features/leaderboard/LeaderboardSection";
import { WorkShowcase } from "./features/showcase/WorkShowcase";
import { LeadMagnetSection } from "./features/lead-magnet/LeadMagnetSection";
import { PricingSection } from "./features/pricing/PricingSection";
import { FinalCta } from "./features/cta/FinalCta";
import { AgentDetailModal } from "./features/agent-detail/AgentDetailModal";
import { useAgentModal } from "./features/agent-detail/useAgentModal";
import { useHashScroll } from "./hooks/useHashScroll";
import { navLinks, navCta } from "./data/navLinks";
import { footerLinks, footerCopyright } from "./data/footerLinks";

function App() {
  const { openAgentId, openAgent, closeAgent } = useAgentModal();
  useHashScroll();

  return (
    <>
      <Navbar brandName="AI Team" logoEmoji="🤖" links={navLinks} cta={navCta} />
      <Hero />
      <HeroMarquee />
      <HowItWorks />
      <TeamSection onOpenAgent={openAgent} />
      <LeaderboardSection />
      <WorkShowcase />
      <LeadMagnetSection onOpenAgent={openAgent} />
      <PricingSection />
      <FinalCta />
      <Footer brandName="AI Team" logoEmoji="🤖" copyright={footerCopyright} links={footerLinks} />
      <AgentDetailModal agentId={openAgentId} onClose={closeAgent} />
    </>
  );
}

export default App;
