import type { ComponentType } from "react";
import ParticleBackground from "@/components/ParticleBackground";
import SidePanel from "@/components/SidePanel";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import EducationSection from "@/components/EducationSection";
import ExperienceSection from "@/components/ExperienceSection";
import SkillsSection from "@/components/SkillsSection";
import SaaSSection from "@/components/SaaSSection";
import ProjectsSection from "@/components/ProjectsSection";
import ResearchSection from "@/components/ResearchSection";
import DSASection from "@/components/DSASection";
import AchievementsSection from "@/components/AchievementsSection";
import CertificationsSection from "@/components/CertificationsSection";
import OpenSourceSection from "@/components/OpenSourceSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";
import ProfileGate from "@/components/ProfileGate";
import { SECTION_ORDER, useProfile } from "@/lib/profile";

const SECTIONS: Record<string, ComponentType> = {
  education: EducationSection,
  experience: ExperienceSection,
  skills: SkillsSection,
  saas: SaaSSection,
  projects: ProjectsSection,
  research: ResearchSection,
  dsa: DSASection,
  achievements: AchievementsSection,
  certifications: CertificationsSection,
  opensource: OpenSourceSection,
  contact: ContactSection,
};

const Index = () => {
  const { profile } = useProfile();

  if (!profile) {
    return (
      <div className="relative">
        <ParticleBackground />
        <ProfileGate />
      </div>
    );
  }

  return (
    <div className="relative" key={profile}>
      <ParticleBackground />
      <SidePanel />
      <div className="relative z-50">
        <Navbar />
      </div>
      <main className="relative z-10">
        <HeroSection />
        {SECTION_ORDER[profile].map((id) => {
          const Section = SECTIONS[id];
          return <Section key={id} />;
        })}
      </main>
      <Footer />
    </div>
  );
};

export default Index;
