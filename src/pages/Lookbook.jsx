import React, { useState } from 'react';
import { Link } from 'react-router-dom';

export default function Lookbook() {
  // Stato per gestire il filtro attivo
  const [filter, setFilter] = useState('tutti');

  // Array di immagini segnaposto (sostituiremo con le foto reali)
  const images = [
    { id: 1, category: 'cerimonia', label: 'Abito da cerimonia', ratio: 'aspect-[3/4]' },
    { id: 2, category: 'dettagli', label: 'Dettaglio pizzo', ratio: 'aspect-square' },
    { id: 3, category: 'atelier', label: 'Sala prove', ratio: 'aspect-[4/3]' },
    { id: 4, category: 'cerimonia', label: 'Abito da sposa', ratio: 'aspect-[3/4]' },
    { id: 5, category: 'dettagli', label: 'Cucitura a mano', ratio: 'aspect-square' },
    { id: 6, category: 'atelier', label: 'Tessuti', ratio: 'aspect-[4/3]' },
    { id: 7, category: 'cerimonia', label: 'Abito da madrina', ratio: 'aspect-[3/4]' },
    { id: 8, category: 'dettagli', label: 'Bottoni gioiello', ratio: 'aspect-square' },
  ];

  // Filtri disponibili
  const filters = [
    { id: 'tutti', label: 'Tutti' },
    { id: 'cerimonia', label: 'Cerimonia' },
    { id: 'dettagli', label: 'Dettagli' },
    { id: 'atelier', label: 'Atelier' },
  ];

  // Logica per filtrare le immagini
  const filteredImages = filter === 'tutti' 
    ? images 
    : images.filter(img => img.category === filter);

  return (
    <div className="py-24 bg-sfondo min-h-screen">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Intestazione */}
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
              className={`group relative overflow-hidden rounded-xl bg-prugna-tenue border border-linee ${img.ratio} animate-fade-in`}
            >
              {/* Placeholder finché non arrivano le foto reali */}
              <div className="absolute inset-0 flex items-center justify-center p-4 text-center">
                <span className="text-prugna/50 font-serif italic text-lg group-hover:scale-105 transition-transform duration-500">
                  {img.label}
                </span>
              </div>
              
              {/* Overlay hover */}
              <div className="absolute inset-0 bg-prugna/0 group-hover:bg-prugna/20 transition-colors duration-300" />
            </div>
          ))}
        </div>

        {/* CTA finale */}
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