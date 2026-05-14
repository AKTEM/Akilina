import { ThemeProvider } from './context/ThemeContext';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Philosophy from './components/Philosophy';
import Values from './components/Values';
import Services from './components/Services';
import WhyChoose from './components/WhyChoose';
import Careers from './components/Careers';
import Contact from './components/Contact';
import Footer from './components/Footer';

function AppContent() {
  return (
    <div className="bg-white dark:bg-brand-dark transition-colors duration-300">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Philosophy />
        <Values />
        <Services />
        <WhyChoose />
        <Careers />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <AppContent />
    </ThemeProvider>
  );
}
