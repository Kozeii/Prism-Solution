import Hero from "@/components/landing/Hero";
import Navbar from "@/components/landing/Navbar";
import Services from "@/components/landing/Services";
import Solutions from "@/components/landing/Solutions";
import Projects from "@/components/landing/Projects";
import About from "@/components/landing/About";
import Contact from "@/components/landing/Contact";
import Footer from "@/components/landing/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Services />
        <Solutions />
        <Projects />
        <About />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
