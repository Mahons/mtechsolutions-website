import Nav from './_components/Nav';
import Hero from './_components/Hero';
import Services from './_components/Services';
import Expertise from './_components/Expertise';
import Credibility from './_components/Credibility';
import Experience from './_components/Experience';
import Engagements from './_components/Engagements';
import About from './_components/About';
import Contact from './_components/Contact';
import Footer from './_components/Footer';

// Prototype of the 2027 homepage. Lives at /preview-2027 so the current homepage is untouched.
export default function Preview2027() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Services />
        <Expertise />
        <Credibility />
        <Experience />
        <Engagements />
        <About />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
