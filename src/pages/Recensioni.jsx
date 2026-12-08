import React from 'react';
import { Link } from 'react-router-dom';

export default function Recensioni() {
  const placeholders = [1, 2, 3];

  return (
    <div className="py-24 bg-sfondo min-h-screen">
      <div className="max-w-6xl mx-auto px-6">
        
        {/* Intestazione */}
        <div className="text-center mb-16 space-y-6">
          <h1 className="text-4xl md:text-5xl font-semibold tracking-tight text-prugna">
            Dicono di noi
          </h1>
          
          <div className="flex flex-col items-center justify-center gap-4">
            {/* Badge Google + Stelle */}
            <div className="flex items-center gap-3 bg-white px-6 py-3 rounded-full border border-linee shadow-sm">
              <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" width="24px" height="24px">
                <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/>
                <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"/>
                <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"/>
                <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/>
              </svg>
              
              <div className="flex gap-0.5 text-champagne text-lg">
                <span>★</span><span>★</span><span>★</span><span>★</span><span>★</span>
              </div>
              
              <span className="font-semibold text-testo ml-1">5,0</span>
            </div>

            <p className="text-lg text-testo-soft font-medium">
              Basato su 8 recensioni verificate
            </p>
            
            {/* Link aggiornato */}
            <a 
              href="https://maps.app.goo.gl/op3Bhened6GwxgQR9" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-sm text-prugna underline hover:text-champagne transition-colors"
            >
              Leggi tutte le recensioni su Google Maps
            </a>
          </div>
        </div>

        {/* Griglia Recensioni / Segnaposto */}
        <div className="grid md:grid-cols-3 gap-8">
          {placeholders.map((item) => (
            <div key={item} className="bg-white p-8 rounded-2xl border border-linee shadow-sm flex flex-col h-full">
              <div className="flex justify-between items-start mb-4">
                <div className="flex gap-1 text-champagne text-sm">
                  <span>★</span><span>★</span><span>★</span><span>★</span><span>★</span>
                </div>
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" width="16px" height="16px" className="opacity-50">
                  <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/>
                  <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"/>
                  <path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"/>
                  <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/>
                </svg>
              </div>
              
              <p className="text-testo-soft italic font-serif text-lg leading-relaxed mb-6 flex-grow">
                "Le recensioni verificate arriveranno qui. Presto potrai leggere le esperienze delle nostre clienti."
              </p>
              
              <div className="flex items-center gap-3 mt-auto pt-4 border-t border-linee/50">
                <div className="w-10 h-10 rounded-full bg-prugna-tenue flex items-center justify-center text-prugna font-serif font-bold">
                  R
                </div>
                <div>
                  <p className="text-sm font-semibold text-prugna">Cliente Raia</p>
                  <p className="text-xs text-testo-soft">Recensione verificata</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA finale */}
        <div className="mt-20 text-center space-y-6">
          <p className="text-lg text-testo-soft">Vuoi raccontarci la tua esperienza?</p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link to="/#contatti" className="bg-prugna text-white px-8 py-4 rounded-full font-medium hover:bg-prugna-scuro transition-colors shadow-sm">
              Prenota un appuntamento
            </Link>
            
            {/* Link aggiornato */}
            <a href="https://maps.app.goo.gl/op3Bhened6GwxgQR9" target="_blank" rel="noopener noreferrer" className="border border-prugna text-prugna px-8 py-4 rounded-full font-medium hover:bg-prugna-tenue transition-colors">
              Lascia una recensione
            </a>
          </div>
        </div>

      </div>
    </div>
  );
}