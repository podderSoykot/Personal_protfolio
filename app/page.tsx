import Header from "@/components/header"
import HeroSection from "@/components/hero-section"
import AboutSection from "@/components/about-section"
import ExperienceSection from "@/components/experience-section"
import EducationSection from "@/components/education-section"
import SkillsSection from "@/components/skills-section"
import DatabaseSection from "@/components/database-section"
import Footer from "@/components/footer"
import ScrollToTopButton from "@/components/scroll-to-top-button"

export default function HomePage() {
  return (
    <div className="flex flex-col min-h-screen bg-transparent text-white">
      {" "}
      {/* Changed background to transparent and text to white */}
      <Header />
      <main className="flex-1">
        <HeroSection />
        <AboutSection />
        <ExperienceSection />
        <EducationSection />
        <SkillsSection />
        <DatabaseSection />
      </main>
      <Footer />
      <ScrollToTopButton />
    </div>
  )
}
