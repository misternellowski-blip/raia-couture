import React, { useState } from 'react';
import { Link } from 'react-router-dom';

export default function Lookbook() {
  const [filter, setFilter] = useState('tutti');

  // Array aggiornato con le foto reali
  const images = [
    { id: 1, src: '/images/abito-1.jpg', alt: 'Abito bordeaux con pizzo', category: 'cerimonia' },
    { id: 2, src: '/images/abito-2.jpg', alt: 'Abito blu scuro su misura', category: 'cerimonia' },
    { id: 3, src: '/images/abito-3.jpg', alt: 'Abito verde smeraldo con paillettes', category: 'cerimonia' },
    { id: 4, src: '/images/abito-4.jpg', alt: 'Abito lilla elegante', category: 'cerimonia' },
    { id: 5, src: '/images/abito-5.jpg', alt: 'Abito blu reale con dettagli in pizzo', category: 'cerimonia' },
    { id: 6, src: '/images/abito-6.jpg', alt: 'Abito viola con strascico', category: 'cerimonia' },
    { id: 7, src: '/images/abito-7.jpg', alt: 'Abito nero elegante', category: 'cerimonia' },
    { id: 8, src: '/images/abito-8.jpg', alt: 'Abito nero con pizzo e velo', category: 'cerimonia' },
  ];

  const filters = [
    { id: 'tutti', label: 'Tutti' },
    { id: 'cerimonia', label: 'Cerimonia' },
    // Puoi aggiungere altri filtri in futuro (es. 'atelier', 'dettagli') quando avrai le foto specifiche
  ];

  const filteredImages = filter === 'tutti' 
    ? images 
    : images.filter(img => img.category === filter);

  return (
    <div className="py-24 bg-sfondo min-h-screen">
      <div className="max-w-7xl mx-auto px-6">
        
        <div className="text-center mb-16 space-y-4">
          <h1 className="text-4xl md:text-5xl font-semibold tracking-tight text-prugna">
            Ispirazioni e creazioni
          </h1>
          <p className="text-lg text-testo-soft max-w-2xl mx-auto">
            Una selezione di abiti e dettagli realizzati in atelier. Ogni creazione è unica, come la persona che la indossa.
          </p>
        </div>

        {/* Pulsanti Filtro */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {filters.map((f) => (
            <button
              key={f.id}
              onClick={() => setFilter(f.id)}
              className={`px-6 py-2 rounded-full text-sm font-medium transition-colors border ${
                filter === f.id 
                  ? 'bg-prugna text-white border-prugna' 
                  : 'bg-transparent text-testo-soft border-linee hover:border-prugna hover:text-prugna'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>

        {/* Griglia Immagini */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {filteredImages.map((img) => (
            <div 
              key={img.id} 
              className="group relative overflow-hidden rounded-xl bg-prugna-tenue border border-linee aspect-[3/4] animate-fade-in"
            >
              <img 
                src={img.src} 
                alt={img.alt} 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                loading="lazy"
              />
              
              <div className="absolute inset-0 bg-prugna/0 group-hover:bg-prugna/20 transition-colors duration-300" />
            </div>
          ))}
        </div>

        <div className="mt-20 text-center">
          <p className="text-testo-soft mb-6">Ti piacerebbe indossare una di queste creazioni?</p>
          <Link to="/#contatti" className="inline-block bg-prugna text-white px-8 py-4 rounded-full font-medium hover:bg-prugna-scuro transition-colors shadow-sm">
            Prenota un appuntamento
          </Link>
        </div>

      </div>
    </div>
  );
}