import React from 'react';
import { Link } from 'react-router-dom';

export default function Navbar() {
  return (
    <nav className="sticky top-0 z-50 bg-superficie/90 backdrop-blur-md border-b border-linee">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        
        {/* Logo */}
        <Link to="/" className="text-2xl font-serif font-semibold tracking-wide text-prugna">
          RAIA COUTURE
        </Link>

        {/* Link Desktop */}
        <div className="hidden md:flex items-center gap-6 text-sm font-medium text-testo-soft">
          <Link to="/chi-siamo" className="hover:text-prugna transition-colors">Chi siamo</Link>
          <Link to="/#servizi" className="hover:text-prugna transition-colors">Servizi</Link>
          <Link to="/processo" className="hover:text-prugna transition-colors">Processo</Link>
          <Link to="/lookbook" className="hover:text-prugna transition-colors">Lookbook</Link>
          <Link to="/recensioni" className="hover:text-prugna transition-colors">Recensioni</Link> {/* <-- Nuovo */}
          <Link to="/#contatti" className="hover:text-prugna transition-colors">Contatti</Link>
        </div>

        {/* CTA */}
        <div className="hidden md:block">
          <Link to="/#contatti" className="bg-prugna text-white px-6 py-2.5 rounded-full text-sm font-medium hover:bg-prugna-scuro transition-colors">
            Prenota appuntamento
          </Link>
        </div>
      </div>
    </nav>
  );
}