import React from 'react';

export default function Cookie() {
  return (
    <div className="py-24 bg-sfondo min-h-screen">
      <div className="max-w-3xl mx-auto px-6">
        <h1 className="text-3xl md:text-4xl font-semibold tracking-tight text-prugna mb-8">
          Cookie Policy
        </h1>
        
        <div className="bg-white p-8 md:p-12 rounded-2xl shadow-sm border border-linee space-y-6 text-testo-soft leading-relaxed">
          <p className="text-sm italic text-champagne border-l-2 border-champagne pl-4 py-1">
            Nota per il titolare: anche questo testo va validato. In base alle normative italiane, se il sito utilizza solo cookie tecnici non serve il banner, ma è bene specificarlo.
          </p>

          <section className="space-y-3">
            <h2 className="text-xl font-serif font-semibold text-prugna">Cosa sono i cookie?</h2>
            <p>
              I cookie sono piccoli file di testo che i siti visitati dagli utenti inviano ai loro terminali, dove vengono memorizzati per essere poi ritrasmessi agli stessi siti alla visita successiva.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-serif font-semibold text-prugna">Cookie utilizzati da questo sito</h2>
            <p>
              Questo sito web non utilizza cookie di profilazione per inviare pubblicità personalizzata. Utilizziamo esclusivamente:
            </p>
            <ul className="list-disc pl-5 space-y-1">
              <li><strong>Cookie tecnici:</strong> necessari per il corretto funzionamento del sito.</li>
              <li><strong>Cookie di terze parti:</strong> la pagina Contatti include una mappa di Google Maps. Google potrebbe installare cookie per tracciare l'utilizzo della mappa. Ti invitiamo a consultare la Cookie Policy di Google per maggiori informazioni.</li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-serif font-semibold text-prugna">Come disabilitare i cookie</h2>
            <p>
              Puoi gestire le preferenze sui cookie direttamente dalle impostazioni del tuo browser (Chrome, Safari, Firefox, Edge, ecc.). La disabilitazione dei cookie potrebbe limitare alcune funzionalità del sito (come la visualizzazione della mappa).
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}