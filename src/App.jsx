import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Achievements from './components/Achievements';
import Certifications from './components/Certifications';
import Contact from './components/Contact';
import Footer from './components/Footer';
import CustomCursor from './components/CustomCursor';
import ProjectDetail from './pages/ProjectDetail';
import './App.css';

const Home = () => (
  <motion.main
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    transition={{ duration: 0.8 }}
  >
    <Hero />
    <About />
    <Skills />
    <Projects />
    <Experience />
    <Achievements />
    <Certifications />
    <Contact />
  </motion.main>
);

function App() {
  return (
    <Router>
      <div className="relative selection:bg-accent-olive/30 selection:text-black dark:selection:bg-accent-purple/30 dark:selection:text-white overflow-x-hidden">
        <CustomCursor />
        
        <Navbar />

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/project/:projectId" element={<ProjectDetail />} />
        </Routes>

        <Footer />
      </div>
    </Router>
  );
}

export default App;
