import Nav from "@/components/Nav";
import { About, Blog, Contact, Experience, Footer, GallerySection, Hero, Process, ServicesSection, Skills, Work } from "@/components/Sections";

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
        <Blog />
        <Skills />
        <Process />
        <GallerySection />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
