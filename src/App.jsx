import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { LanguageProvider } from './context/LanguageContext';
import { ThemeProvider } from './context/ThemeContext';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import About from './pages/About';
import Work from './pages/Work';
import Contact from './pages/Contact';

function App() {
  return (
    <LanguageProvider>
      <ThemeProvider>
        {/* ① On précise le préfixe commun */}
        <BrowserRouter basename="/portfolio">
          <div className="blob"></div>
          <div className="blob"></div>
          <Navbar />

          {/* ② Les routes redeviennent « propres » */}
          <Routes>
            <Route path="/"        element={<Home />}   />
            <Route path="/about"   element={<About />}  />
            <Route path="/work"    element={<Work />}   />
            {/* <Route path="/contact" element={<Contact />} /> */}
          </Routes>
        </BrowserRouter>
      </ThemeProvider>
    </LanguageProvider>
  );
}

export default App;