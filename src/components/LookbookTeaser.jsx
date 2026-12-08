import React from 'react';

export default function LookbookTeaser() {
  // Array di placeholder per le foto
  const images = [1, 2, 3, 4, 5, 6];

  return (
    <section id="lookbook" className="py-24 bg-superficie border-t border-linee">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-3xl md:text-4xl font-semibold tracking-tight">Ispirazioni e creazioni</h2>
          <p className="text-testo-soft max-w-2xl mx-auto">
            Una selezione di abiti e dettagli realizzati in atelier. Ogni creazione è unica, come la persona che la indossa.
          </p>
        </div>

        {/* Griglia Immagini */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6 mb-12">
          {images.map((img) => (
            <div 
              key={img} 
              className="group relative aspect-[3/4] overflow-hidden rounded-xl bg-sfondo border border-linee"
            >
              {/* Placeholder finché non arrivano le foto vere */}
              <div className="absolute inset-0 flex items-center justify-center text-prugna/30 group-hover:scale-105 transition-transform duration-500">
                <span className="font-serif italic text-lg">Foto {img}</span>
              </div>
              
              {/* Overlay hover */}
              <div className="absolute inset-0 bg-prugna/0 group-hover:bg-prugna/10 transition-colors duration-300" />
            </div>
          ))}
        </div>

        <div className="text-center">
          <a 
            href="/lookbook" 
            className="inline-block border border-prugna text-prugna px-8 py-3 rounded-full font-medium hover:bg-prugna hover:text-white transition-colors"
          >
            Vedi la galleria completa
          </a>
        </div>
      </div>
    </section>
  );
}