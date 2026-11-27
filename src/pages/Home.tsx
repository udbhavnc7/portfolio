import Hero from "../components/Hero";
import About from "../components/About";
import Projects from "../components/Projects";
import Skills from "../components/Skills";
import Journey from "../components/Journey";
import Certifications from "../components/Certifications";
import Achievements from "../components/Achievements";
import CodeChronicles from "../components/CodeChronicles";
import Writing from "../components/Writing";
import Contact from "../components/Contact";

export default function Home() {
  return (
    <main>
      <Hero />
      <About />
      <Projects />
      <Skills />
      <Journey />
      <Certifications />
      <Achievements />
      <CodeChronicles limit={3} />
      <Writing />
      <Contact />
    </main>
  );
}
