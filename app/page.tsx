import Navbar from "@/components/Navbar";
import ScrollProgress from "@/components/ScrollProgress";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import Projects from "@/components/Projects";
import Process from "@/components/Process";
import About from "@/components/About";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <ScrollProgress />
      <Navbar />
      <main>
        <Hero />
        <Marquee />
        {/* Seções numeradas na tela: 01 → 03 */}
        <Projects />
        <Process />
        <About />
      </main>
      <Footer />
      {/* Grão de filme por cima de tudo */}
      <div className="grain" aria-hidden />
    </>
  );
}
