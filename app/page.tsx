import Hero from "@/sections/Hero";
import About from "@/sections/About";
import Timeline from "@/sections/Timeline";
import Projects from "@/sections/Projects";
import TechStack from "@/sections/TechStack";
import Contact from "@/sections/Contact";

// Re-read the database at most once a minute (Incremental Static Regeneration).
export const revalidate = 60;

export default function Home() {
  return (
    <main>
      <Hero />

      <About />

      <Timeline />

      <Projects />

      <TechStack />

      <Contact />
    </main>
  );
}
