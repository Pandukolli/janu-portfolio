import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import { Skills, Experience } from "@/components/SkillsAndExp";
import { Projects, Achievements, Education } from "@/components/MoreSections";
import { Contact, Footer } from "@/components/ContactFooter";

export default function Home() {
  return (
    <main className="relative min-h-screen">
      {/* Noise Texture Overlay */}
      <div className="noise" aria-hidden="true" />
      
      <Navbar />
      
      <div className="space-y-0 relative">
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Achievements />
        <Education />
        <Contact />
        <Footer />
      </div>

      {/* Atmospheric Background Elements */}
      <div className="fixed top-0 right-0 -z-10 w-[800px] h-[800px] bg-primary/5 blur-[150px] rounded-full pointer-events-none" />
      <div className="fixed bottom-0 left-0 -z-10 w-[800px] h-[800px] bg-secondary/5 blur-[150px] rounded-full pointer-events-none" />
    </main>
  );
}
