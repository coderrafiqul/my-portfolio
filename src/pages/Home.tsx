import About from "../componens/About";
import Contact from "../componens/Contact";
import Footer from "../componens/Footer";
import Hero from "../componens/Hero";
import Projects from "../componens/Projects";
import Skills from "../componens/skills";
import Work from "../componens/Work";

function Home() {
  return (
    <div>
      <Hero />
      <About />
      <Skills />
      <Projects />
      <Work />
      <Contact />
      <Footer />
    </div>
  );
}

export default Home;
