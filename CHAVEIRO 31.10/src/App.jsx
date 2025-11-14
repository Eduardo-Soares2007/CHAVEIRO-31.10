import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Services from './components/Services';
import Products from './components/Products';
import Gallery from './components/Gallery';
import About from './components/About';
import DistanceCalculator from './components/DistanceCalculator';
import Contact from './components/Contact';
import Footer from './components/Footer';
import Preloader from './components/Preloader';
import FloatingButtons from './components/FloatingButtons';
import ScrollProgress from './components/ScrollProgress';

function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simula o carregamento de recursos
    const timer = setTimeout(() => {
      setLoading(false);
      const preloader = document.querySelector('.preloader');
      if (preloader) {
        preloader.style.opacity = '0';
        setTimeout(() => {
          preloader.style.display = 'none';
        }, 500); // Tempo da transição no CSS
      }
    }, 1500);

    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    // Adiciona a classe 'active' para as animações fade-in
    const handleScroll = () => {
      const elements = document.querySelectorAll('.fade-in');
      elements.forEach(el => {
        if (el.getBoundingClientRect().top < window.innerHeight - 100) {
          el.classList.add('active');
        }
      });
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Executa uma vez ao carregar
    return () => window.removeEventListener('scroll', handleScroll);
  }, [loading]); // Roda o efeito quando o loading termina

  if (loading) {
    return <Preloader />;
  }

  return (
    <>
      <ScrollProgress />
      <Header />
      
      <main>
        <Hero />
        <Services />
        <Products />
        <Gallery />
        <About />
        <DistanceCalculator />
        <Contact />
      </main>
      
      <Footer />
      <FloatingButtons />
    </>
  );
}

export default App;
