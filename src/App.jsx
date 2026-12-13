import "./styles.css";
import EgodexBackground from "./components/EgodexBackground";
import "./styles/egodex-theme.css";
import Header from "./components/Header";
import WorkExperience from "./components/WorkExperience";
import TechStack from "./components/TechStack";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import Hero from "./components/Hero";

function App() {
  return (
    <div className="egodex-theme min-h-screen text-white relative overflow-hidden">
      <EgodexBackground />
      <div className="portfolio-content relative mx-auto max-w-4xl px-4 sm:px-6 md:px-8 py-8 sm:py-10 md:py-14">
        <Header />
        <div id="about">
          <Hero />
        </div>

        <div className="mt-14">
          <div id="experience">
            <WorkExperience />
          </div>
        </div>
        <div className="mt-14">
          <div id="tech">
            <TechStack />
          </div>
        </div>
        <div className="mt-14">
          <div id="certificates">
            <Projects />
          </div>
        </div>
        <div className="mt-14">
          <div id="contact">
            <Contact />
          </div>
        </div>
        <Footer />
      </div>
    </div>
  );
}

export default App;
