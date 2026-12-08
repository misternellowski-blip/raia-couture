import React from 'react';

export default function Hero() {
  return (
    <section className="relative bg-sfondo py-20 md:py-32 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-12 md:gap-20 items-center">
          
          {/* Colonna Testo */}
          <div className="space-y-8 text-center md:text-left">
            <h1 className="text-4xl md:text-6xl font-semibold leading-[1.1] tracking-tight text-prugna">
              L'abito che hai sempre sognato, <span className="italic text-champagne">cucito su di te.</span>
            </h1>
            
            <p className="text-lg md:text-xl text-testo-soft max-w-lg mx-auto md:mx-0">
              Atelier di abiti da cerimonia su misura a Lusciano. Qualità sartoriale per esaltare ogni donna.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center gap-4 justify-center md:justify-start">
              <a href="#contatti" className="w-full sm:w-auto bg-prugna text-white px-8 py-4 rounded-full font-medium hover:bg-prugna-scuro transition-colors shadow-sm text-center">
                Prenota il tuo appuntamento
              </a>
              <a href="#processo" className="w-full sm:w-auto border border-prugna text-prugna px-8 py-4 rounded-full font-medium hover:bg-prugna-tenue transition-colors text-center">
                Scopri come lavoriamo
              </a>
            </div>
          </div>

          {/* Colonna Immagine (Placeholder temporaneo) */}
          <div className="relative aspect-[4/5] md:aspect-[3/4] rounded-t-full rounded-b-2xl overflow-hidden bg-prugna-tenue shadow-xl border-4 border-white">
            {/* Sostituiremo questo div con un tag <img> quando avrai le foto reali */}
            <div className="absolute inset-0 flex items-center justify-center text-prugna/40">
              <span className="font-serif text-xl italic">Immagine Atelier</span>
            </div>
          </div>

        </div>

        {/* Trust Strip */}
        <div className="mt-20 pt-8 border-t border-linee flex flex-wrap justify-center gap-x-8 gap-y-4 text-sm text-testo-soft font-medium">
          <span className="flex items-center gap-2">✦ Su appuntamento</span>
          <span className="flex items-center gap-2">✦ Abiti su misura</span>
          <span className="flex items-center gap-2">✦ Lusciano (CE)</span>
          <span className="flex items-center gap-2">✦ 5,0 su Google (8 recensioni)</span>
        </div>
      </div>
    </section>
  );
}