import Header from "@/components/layout/Navbar";
import Intro from "@/features/intro/Intro";
import Projects from "@/features/projects/Projects";
import Experience from "@/features/experience/Experience";
import Skills from "@/features/skills/Skills";
import Contact from "@/features/contact/Contact";

export default function HomePage() {
  return (
    <>
      <Header />
      <main>
        <Intro />
        <Projects />
        <Experience />
        <Skills />
      </main>
      <Contact />
    </>
  );
}
