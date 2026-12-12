import Hero from "../components/home/Hero";
import About from "../components/home/About";
import Experience from "../components/home/Experience";
import Skills from "../components/home/Skills";
import WorksGrid from "../components/home/WorksGrid";
import Contact from "../components/home/Contact";
import { SlideCounter } from "../components/ui";
import { usePresenter } from "../lib/usePresenter";

export default function Home() {
  usePresenter();
  return (
    <main>
      <Hero />
      <About />
      <Experience />
      <Skills />
      <WorksGrid />
      <Contact />
      <SlideCounter />
    </main>
  );
}
