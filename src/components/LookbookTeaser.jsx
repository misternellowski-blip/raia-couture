import React from 'react';
import { Link } from 'react-router-dom';

export default function LookbookTeaser() {
  const images = [
    { src: '/images/abito-1.jpg', alt: 'Abito bordeaux con pizzo' },
    { src: '/images/abito-2.jpg', alt: 'Abito blu scuro su misura' },
    { src: '/images/abito-3.jpg', alt: 'Abito verde smeraldo con paillettes' },
    { src: '/images/abito-4.jpg', alt: 'Abito lilla elegante' },
    { src: '/images/abito-5.jpg', alt: 'Abito blu reale con dettagli in pizzo' },
    { src: '/images/abito-6.jpg', alt: 'Abito viola con strascico' },
  ];

  return (
    <section id="lookbook" className="py-24 bg-superficie border-t border-linee">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-3xl md:text-4xl font-semibold tracking-tight text-prugna">Ispirazioni e creazioni</h2>
          <p className="text-testo-soft max-w-2xl mx-auto">
            Una selezione di abiti e dettagli realizzati in atelier. Ogni creazione è unica, come la persona che la indossa.
          </p>
        </div>

        {/* Griglia Immagini */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6 mb-12">
          {images.map((img, index) => (
            <div 
              key={index} 
              className="group relative aspect-[3/4] overflow-hidden rounded-xl bg-sfondo border border-linee"
            >
              <img 
                src={img.src} 
                alt={img.alt} 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                loading="lazy"
              />
              
              {/* Overlay hover */}
              <div className="absolute inset-0 bg-prugna/0 group-hover:bg-prugna/20 transition-colors duration-300" />
            </div>
          ))}
        </div>

        <div className="text-center">
          <Link 
            to="/lookbook" 
            className="inline-block border border-prugna text-prugna px-8 py-3 rounded-full font-medium hover:bg-prugna hover:text-white transition-colors"
          >
            Vedi la galleria completa
          </Link>
        </div>
      </div>
    </section>
  );
}