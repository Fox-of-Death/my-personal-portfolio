import React from 'react'
import './App.css'
import 'bootstrap-icons/font/bootstrap-icons.css'
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import Home from "./pages/Home";
import About from "./pages/About";
import Education from "./pages/Education";
import Work from "./pages/Work";
import Projects from "./pages/Projects";
import Skills from "./pages/Skills";
import Contact from "./pages/Contact";

function App() {
  return (
    <div className="font-sans scroll-smooth">
      <Navbar />
      <main>
        <section id="home" className="min-h-screen flex items-center justify-center bg-gray-100">
          <Home />
        </section>

        <section id="about" className="min-h-screen flex items-center justify-center bg-white">
          <About />
        </section>

        <section id="education" className="min-h-screen flex items-center justify-center bg-gray-100">
          <Education />
        </section>

        <section id="work" className="min-h-screen flex items-center justify-center bg-white">
          <Work />
        </section>

        <section id="projects" className="min-h-screen flex items-center justify-center bg-gray-100">
          <Projects />
        </section>

        <section id="skills" className="min-h-screen flex items-center justify-center bg-white">
          <Skills />
        </section>

        <section id="contact" className="min-h-screen flex items-center justify-center bg-gray-100">
          <Contact />
        </section>
      </main>
      <Footer />
    </div>
  );
}

export default App