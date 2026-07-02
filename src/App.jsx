import MainLayout from "./layouts/MainLayout";
import Hero from "./sections/Hero";
import About from "./sections/About";
import Journey from "./sections/Journey";
import Education from "./sections/Education";
import Leadership from "./sections/Leadership";
import Skills from "./sections/Skills";
import Projects from "./sections/Projects";
import Certifications from "./sections/Certifications";
import BeyondEngineering from "./sections/BeyondEngineering";
import Contact from "./sections/Contact";

export default function App() {
  return (
    <MainLayout>
      <Hero />
      <About />
      <Journey />
      <Education />
      <Leadership />
      <Skills />
      <Projects />
      <Certifications />
      <BeyondEngineering />
      <Contact />
    </MainLayout>
  );
}
