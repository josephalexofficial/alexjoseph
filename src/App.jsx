import Navbar from './components/Navbar';
import Home from './pages/Home';
import About from './pages/About';
import Skills from './pages/Skills';
import Projects from './pages/Projects';
import Contact from './pages/Contact';

function App() {
  return (
    <div className="App">
      <Navbar />
      <main>
        <section id="home" className="relative z-10 h-screen">
          <Home />
        </section>
        <section id="about" className="relative z-10 min-h-screen md:h-screen">
          <About />
        </section>
        <section id="skills" className="relative z-10 min-h-screen md:h-screen">
          <Skills />
        </section>
        <section id="projects" className="relative z-10 min-h-screen md:h-screen">
          <Projects />
        </section>
        <section id="contact" className="relative z-10 min-h-screen md:h-screen">
          <Contact />
        </section>
      </main>
    </div>
  );
}

export default App;
