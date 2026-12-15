import Nav from "./components/Nav";
import Hero from "./components/Hero";
import Results from "./components/Results";
import Projects from "./components/Projects";
import Experience from "./components/Experience";
import Skills from "./components/Skills";
import Education from "./components/Education";
import Contact from "./components/Contact";
import { useScrollReveal } from "./motion";

export default function App() {
  useScrollReveal();
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Results />
        <Projects />
        <Experience />
        <Skills />
        <Education />
      </main>
      <Contact />
    </>
  );
}
