import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { HeroSection } from '@/components/sections/HeroSection';
import { AboutSection } from '@/components/sections/AboutSection';
import { TechSection } from '@/components/sections/TechSection';
import { ProjectsSection } from '@/components/sections/ProjectsSection';
import { ExperienceSection } from '@/components/sections/ExperienceSection';
import { TestimonialsSection } from '@/components/sections/TestimonialsSection';
import { ContactSection } from '@/components/sections/ContactSection';

/**
 * Main portfolio landing page composing the floating navigation bar,
 * all six Obsidian Studio portfolio bands plus Hero, and the footer.
 *
 * @returns {JSX.Element} Complete Pedro Fonseca portfolio page.
 */
export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col bg-canvas text-on-surface">
      <Navbar />
      <main className="flex-1 w-full pt-16">
        <HeroSection />
        <AboutSection />
        <TechSection />
        <ProjectsSection />
        <ExperienceSection />
        <TestimonialsSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
