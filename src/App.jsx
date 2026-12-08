import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import ScrollToTop from './components/ScrollToTop';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import ChiSiamo from './pages/ChiSiamo';
import Processo from './pages/Processo';
import Lookbook from './pages/Lookbook';
import Recensioni from './pages/Recensioni';
import Privacy from './pages/Privacy'; // <-- Nuovo
import Cookie from './pages/Cookie'; // <-- Nuovo

function App() {
  return (
    <Router>
      <ScrollToTop />
      <div className="min-h-screen bg-sfondo font-sans flex flex-col">
        <Navbar />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/chi-siamo" element={<ChiSiamo />} />
            <Route path="/processo" element={<Processo />} />
            <Route path="/lookbook" element={<Lookbook />} />
            <Route path="/recensioni" element={<Recensioni />} />
            <Route path="/privacy" element={<Privacy />} /> {/* <-- Nuova rotta */}
            <Route path="/cookie" element={<Cookie />} /> {/* <-- Nuova rotta */}
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;