import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Projects from "@/components/Projects";
import About from "@/components/About";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <>
      <a href="#projects" className="skip">
        Skip to projects
      </a>
      <Navbar />
      <main>
        <Hero />
        <Projects />
        <About />
      </main>
      <Contact />
    </>
  );
}
