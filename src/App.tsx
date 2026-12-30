import { useCallback, useEffect, useState } from "react";
import { projects, type Project } from "./content";
import { useTheme } from "./lib/hooks";
import { About } from "./components/About";
import { Background } from "./components/Background";
import { CaseStudy } from "./components/CaseStudy";
import { Certifications } from "./components/Certifications";
import { Contact } from "./components/Contact";
import { Education } from "./components/Education";
import { Footer } from "./components/Footer";
import { Hero } from "./components/Hero";
import { Nav } from "./components/Nav";
import { Pillars } from "./components/Pillars";
import { Projects } from "./components/Projects";
import { Resume } from "./components/Resume";
import { Skills } from "./components/Skills";

type Slug = Project["slug"];
const CASE_PREFIX = "#case-";

function slugFromHash(): Slug | null {
  const id = window.location.hash.startsWith(CASE_PREFIX)
    ? window.location.hash.slice(CASE_PREFIX.length)
    : "";
  return projects.find((p) => p.slug === id)?.slug ?? null;
}

export default function App() {
  const { theme, toggle } = useTheme();
  const [caseSlug, setCaseSlug] = useState<Slug | null>(slugFromHash);

  // Case studies are addressable (#case-<slug>) so the browser back button returns to Projects.
  useEffect(() => {
    const sync = () => setCaseSlug(slugFromHash());
    window.addEventListener("popstate", sync);
    return () => window.removeEventListener("popstate", sync);
  }, []);

  const openCase = useCallback((slug: Slug) => {
    const url = `${CASE_PREFIX}${slug}`;
    if (slugFromHash()) window.history.replaceState(window.history.state, "", url);
    else window.history.pushState({ caseStudy: true }, "", url);
    setCaseSlug(slug);
  }, []);

  const closeCase = useCallback(() => {
    if (window.history.state?.caseStudy) {
      window.history.back();
    } else {
      // Opened from a shared link: drop the hash and land on the Projects section.
      window.history.replaceState(null, "", "#projects");
      setCaseSlug(null);
      requestAnimationFrame(() => document.getElementById("projects")?.scrollIntoView());
    }
  }, []);

  return (
    <div className="relative isolate min-h-screen overflow-x-clip">
      <Background />
      <Nav theme={theme} onToggleTheme={toggle} />
      <main id="main">
        <Hero />
        <Pillars />
        <About />
        <Education />
        <Skills />
        <Projects onOpen={openCase} />
        <Certifications />
        <Resume />
        <Contact />
      </main>
      <Footer />
      <CaseStudy slug={caseSlug} onClose={closeCase} onNavigate={openCase} />
    </div>
  );
}
