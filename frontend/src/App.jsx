import Header from "./components/Header.jsx";
import Hero from "./components/Hero.jsx";
import TechMarquee from "./components/TechMarquee.jsx";
import Projects from "./components/Projects.jsx";
import Experience from "./components/Experience.jsx";
import Certificates from "./components/Certificates.jsx";
import Skills from "./components/Skills.jsx";
import Education from "./components/Education.jsx";
import Contact from "./components/Contact.jsx";
import Footer from "./components/Footer.jsx";

export default function App() {
  return (
    <>
      <div className="blob b1" />
      <div className="blob b2" />
      <Header />
      <main id="top">
        <Hero />
        <TechMarquee />
        <Projects />
        <Experience />
        <Certificates />
        <Skills />
        <Education />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
