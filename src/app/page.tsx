import Nav from "@/components/Nav";
import { About, Contact, Experience, Footer, Hero, Process, Security, ServicesSection, Skills, Work } from "@/components/Sections";

export default function Home() {
  return (
    <>
      <Nav />
      <main id="main">
        <Hero />
        <About />
        <Work />
        <ServicesSection />
        <Experience />
        <Security />
        <Skills />
        <Process />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
