import About from "@/components/About";
import BuildNotes from "@/components/BuildNotes";
import Contact from "@/components/Contact";
import Experience from "@/components/Experience";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Projects from "@/components/Projects";

export default function Home() {
  return (
    <>
      <Header />
      <main id="main">
        <Hero />
        <Projects />
        <Experience />
        <BuildNotes />
        <About />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
