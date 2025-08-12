// src/App.jsx
import React from 'react';
import { LanguageProvider } from './contexts/LanguageContext';
import Navbar from './components/Navbar';
import Hero from './sections/Hero';
import Servicios from './sections/Servicios/Servicios';
import Plataformas from './sections/Plataformas/Plataformas';
import Proyectos from './sections/Proyectos/Proyectos';
import Footer from './sections/Footer';
import './App.scss';

function App() {
  return (
    <LanguageProvider>
      <div className="app">
        <Navbar />
        <main>
          <Hero />
          <Servicios />
          <Plataformas />
          <Proyectos />
          <Footer />
        </main>
      </div>
    </LanguageProvider>
  );
}

export default App;