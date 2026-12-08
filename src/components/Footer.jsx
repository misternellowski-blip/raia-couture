import React from 'react';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="bg-prugna-scuro text-superficie pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          
          {/* Brand & Info */}
          <div className="md:col-span-2 space-y-4">
            <Link to="/" className="inline-block">
              <img 
                src="https://graph.facebook.com/110098041833209/picture?type=large" 
                alt="Raia Couture Logo" 
                className="h-20 w-20 object-cover rounded-full border border-superficie/20 shadow-sm"
              />
            </Link>
            <h3 className="text-2xl font-serif font-semibold tracking-wide text-superficie pt-2">
              RAIA COUTURE
            </h3>
            <p className="text-superficie/70 max-w-sm text-sm leading-relaxed">
              Atelier di abiti da cerimonia su misura a Lusciano. Qualità sartoriale per esaltare ogni donna nel suo grande giorno.
            </p>
          </div>

          {/* Link Rapidi */}
          <div className="space-y-4">
            <h4 className="text-champagne font-medium uppercase tracking-wider text-sm">Esplora</h4>
            <ul className="space-y-2 text-sm text-superficie/70">
              <li><Link to="/" className="hover:text-white transition-colors">Home</Link></li>
              <li><Link to="/chi-siamo" className="hover:text-white transition-colors">Chi siamo</Link></li>
              <li><Link to="/#servizi" className="hover:text-white transition-colors">Servizi</Link></li>
              <li><Link to="/lookbook" className="hover:text-white transition-colors">Lookbook</Link></li>
            </ul>
          </div>

          {/* Contatti e Social */}
          <div className="space-y-4">
            <h4 className="text-champagne font-medium uppercase tracking-wider text-sm">Contatti</h4>
            <ul className="space-y-2 text-sm text-superficie/70">
              <li>Viale della Libertà, 62</li>
              <li>81030 Lusciano (CE)</li>
              <li>
                <a href="tel:+393383213773" className="hover:text-white transition-colors">
                  +39 338 321 3773
                </a>
              </li>
              <li>
                <a href="mailto:raiacouture.rc@gmail.com" className="hover:text-white transition-colors">
                  raiacouture.rc@gmail.com
                </a>
              </li>
            </ul>

            {/* Icone Social */}
            <div className="pt-4 flex gap-4">
              <a href="https://www.instagram.com/raiacouture/" target="_blank" rel="noopener noreferrer" className="text-superficie/70 hover:text-champagne transition-colors duration-300" aria-label="Seguici su Instagram">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
                </svg>
              </a>
              <a href="https://www.facebook.com/p/Raia-Couture-100085421884838/" target="_blank" rel="noopener noreferrer" className="text-superficie/70 hover:text-champagne transition-colors duration-300" aria-label="Seguici su Facebook">
                <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path>
                </svg>
              </a>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-superficie/10 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-superficie/50">
          <p>&copy; {new Date().getFullYear()} Raia Couture. Tutti i diritti riservati.</p>
          <div className="flex gap-4">
            <Link to="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link to="/cookie" className="hover:text-white transition-colors">Cookie Policy</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}