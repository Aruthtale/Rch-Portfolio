import { useEffect } from "react";
import { useLenis } from "../hooks/useLenis";
import Cursor from "../components/Cursor";
import ScrollProgress from "../components/ScrollProgress";
import Navigation from "../components/Navigation";
import InkReveal from "../components/InkReveal";
import Hero from "../components/sections/Hero";
import About from "../components/sections/About";
import Skills from "../components/sections/Skills";
import Projects from "../components/sections/Projects";
import Contact from "../components/sections/Contact";
import Footer from "../components/sections/Footer";

function GrainOverlay() {
  return <div className="grain-overlay" aria-hidden="true" />;
}

export default function Home() {
  useLenis();

  useEffect(() => {
    // Disable default cursor on touch devices
    const isTouchDevice = () => window.matchMedia("(pointer: coarse)").matches;
    if (isTouchDevice()) {
      document.body.style.cursor = "auto";
    }
  }, []);

  return (
    <>
      <GrainOverlay />
      <InkReveal />
      <div className="hidden md:block">
        <Cursor />
      </div>
      <ScrollProgress />
      <Navigation />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Contact />
        <Footer />
      </main>
    </>
  );
}
