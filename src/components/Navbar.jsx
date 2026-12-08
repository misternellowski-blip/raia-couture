import React, { useState } from 'react';
import { Link } from 'react-router-dom';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const closeMenu = () => setIsOpen(false);

  return (
    <nav className="sticky top-0 z-50 bg-superficie/90 backdrop-blur-md border-b border-linee">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        
        {/* Logo */}
        <Link to="/" onClick={closeMenu} className="flex items-center gap-3">
          <img 
            src="https://graph.facebook.com/110098041833209/picture?type=large" 
            alt="Raia Couture Logo" 
            className="h-12 w-12 md:h-14 md:w-14 object-cover rounded-full border border-linee shadow-sm"
            onError={(e) => {
              // Fallback nel caso in cui l'immagine FB non carichi
              e.target.style.display = 'none';
              e.target.nextSibling.style.display = 'block';
            }}
          />
          {/* Testo di fallback nascosto di default, mostrato solo se l'immagine fallisce */}
          <span className="hidden text-2xl font-serif font-semibold tracking-wide text-prugna">
            RAIA COUTURE
          </span>
        </Link>

        {/* Link Desktop */}
        <div className="hidden md:flex items-center gap-6 text-sm font-medium text-testo-soft">
          <Link to="/chi-siamo" className="hover:text-prugna transition-colors">Chi siamo</Link>
          <Link to="/#servizi" className="hover:text-prugna transition-colors">Servizi</Link>
          <Link to="/processo" className="hover:text-prugna transition-colors">Processo</Link>
          <Link to="/lookbook" className="hover:text-prugna transition-colors">Lookbook</Link>
          <Link to="/recensioni" className="hover:text-prugna transition-colors">Recensioni</Link>
          <Link to="/#contatti" className="hover:text-prugna transition-colors">Contatti</Link>
        </div>

        {/* CTA Desktop */}
        <div className="hidden md:block">
          <Link to="/#contatti" className="bg-prugna text-white px-6 py-2.5 rounded-full text-sm font-medium hover:bg-prugna-scuro transition-colors">
            Prenota appuntamento
          </Link>
        </div>

        {/* Bottone Hamburger (Solo Mobile) */}
        <button 
          onClick={() => setIsOpen(!isOpen)} 
          className="flex md:hidden items-center justify-center text-prugna p-2 focus:outline-none"
          aria-label="Apri menu"
        >
          {isOpen ? (
            <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          ) : (
            <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          )}
        </button>
      </div>

      {/* Menu a Tendina Mobile */}
      <div 
        className={`md:hidden absolute top-20 left-0 w-full bg-superficie border-b border-linee shadow-lg transition-all duration-300 ease-in-out ${
          isOpen ? 'max-h-[500px] opacity-100 visible' : 'max-h-0 opacity-0 invisible overflow-hidden'
        }`}
      >
        <div className="flex flex-col px-6 py-6 space-y-5 text-base font-medium text-testo-soft">
          <Link onClick={closeMenu} to="/chi-siamo" className="hover:text-prugna transition-colors">Chi siamo</Link>
          <Link onClick={closeMenu} to="/#servizi" className="hover:text-prugna transition-colors">Servizi</Link>
          <Link onClick={closeMenu} to="/processo" className="hover:text-prugna transition-colors">Processo</Link>
          <Link onClick={closeMenu} to="/lookbook" className="hover:text-prugna transition-colors">Lookbook</Link>
          <Link onClick={closeMenu} to="/recensioni" className="hover:text-prugna transition-colors">Recensioni</Link>
          <Link onClick={closeMenu} to="/#contatti" className="hover:text-prugna transition-colors">Contatti</Link>
          
          <div className="pt-4 border-t border-linee">
            <Link onClick={closeMenu} to="/#contatti" className="block text-center bg-prugna text-white px-6 py-3 rounded-full hover:bg-prugna-scuro transition-colors">
              Prenota appuntamento
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}