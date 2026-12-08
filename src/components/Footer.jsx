import React from 'react';
import { Link } from 'react-router-dom'; // <-- Importiamo Link

export default function Footer() {
  return (
    <footer className="bg-prugna-scuro text-superficie pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          
          {/* Brand & Info */}
          <div className="md:col-span-2 space-y-4">
            <h3 className="text-2xl font-serif font-semibold tracking-wide text-superficie">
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

          {/* Contatti */}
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
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-superficie/10 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-superficie/50">
          <p>&copy; {new Date().getFullYear()} Raia Couture. Tutti i diritti riservati.</p>
          <div className="flex gap-4">
            {/* Link aggiornati */}
            <Link to="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link to="/cookie" className="hover:text-white transition-colors">Cookie Policy</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}