import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Contact />
        <Footer />
      </main>

      {/* <main id="home">Our Hero section will go here</main>template_g7yx5v7,service_s76hyk5,_TVf9bgroFLO9L-mw */}
    </>
  );
}

export default App;
