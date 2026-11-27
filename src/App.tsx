import React from 'react';
import Hero from './pages/Hero';
import About from './pages/About';
import Experience from './pages/Experience';
import Contact from './pages/Contact';

function App() {
  return (
    <div className="min-h-screen bg-white">
      <Hero />
      <About />
      <Experience />
      <Contact />
    </div>
  );
}

export default App;
