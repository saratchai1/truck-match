import { AdminDataDemo } from "@/components/AdminDataDemo";
import { BenefitsSection } from "@/components/BenefitsSection";
import { BeforeAfter } from "@/components/BeforeAfter";
import { Dashboard } from "@/components/Dashboard";
import { HeroSection } from "@/components/HeroSection";
import { ImpactSimulator } from "@/components/ImpactSimulator";
import { SearchMatching } from "@/components/SearchMatching";
import { StakeholderCards } from "@/components/StakeholderCards";

export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#f6fbff]">
      <HeroSection />
      <Dashboard />
      <SearchMatching />
      <BeforeAfter />
      <ImpactSimulator />
      <BenefitsSection />
      <StakeholderCards />
      <AdminDataDemo />
    </main>
  );
}
