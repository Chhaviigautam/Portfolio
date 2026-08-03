import { DockDemo } from "@/components/Dock-bottom";
import Projects from "@/components/Projects";
import Skills from "@/components/Skills";
import About from "@/components/About";
import Contact from "@/components/Contact";

const MainPage = () => {
  return (
    <div className="min-h-screen w-full flex flex-col gap-20 items-center justify-center dark:bg-black bg-white">
      <div className="self-start text-left md:max-w-3xl md:mx-auto mx-2 md:mt-40 mt-24">
        <About />
      </div>
      <section id="projects" className="dark:text-white md:max-w-3xl mx-2">
        <Projects />
      </section>
      <section className="md:max-w-3xl mx-2" id="skills">
        <h1 className="text-4xl font-serif">Skills</h1>
        <Skills />
      </section>
      <section className="md:min-w-3xl md:mx-auto mx-2" id="skills">
        <h1 className="text-4xl font-serif tracking-tight">How to connect ?</h1>
        <Contact />
      </section>
      <section className="h-50" id="contact"></section>
      <div className="fixed bottom-8">
        <DockDemo />
      </div>
    </div>
  );
};

export default MainPage;
