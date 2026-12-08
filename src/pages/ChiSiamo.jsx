import React from 'react';

export default function ChiSiamo() {
  return (
    <div className="py-24 bg-sfondo min-h-screen">
      <div className="max-w-4xl mx-auto px-6">
        <div className="text-center mb-16 space-y-4">
          <h1 className="text-4xl md:text-6xl font-semibold tracking-tight text-prugna">
            Un atelier, un abito, una donna.
          </h1>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6 text-lg text-testo-soft leading-relaxed">
            <p>
              <strong className="text-prugna font-medium">Raia Couture</strong> nasce a Lusciano come atelier dedicato agli abiti da cerimonia su misura e sartoriali.
            </p>
            <p>
              Ogni creazione parte da te: dalle tue misure, dal tuo gusto, dal giorno che vuoi ricordare. Non adattiamo un modello a una taglia: costruiamo l'abito intorno alla persona, con tessuti scelti e rifiniture curate a mano.
            </p>
            <p className="italic font-serif text-xl text-prugna border-l-2 border-champagne pl-6 py-2">
              "Qualità su misura per esaltare ogni donna."
            </p>
          </div>
          
          {/* Placeholder immagine atelier */}
          <div className="aspect-[4/5] bg-prugna-tenue rounded-t-full rounded-b-2xl border-4 border-white shadow-lg flex items-center justify-center">
             <span className="text-prugna/40 font-serif italic">Foto Atelier / Titolare</span>
          </div>
        </div>
      </div>
    </div>
  );
}