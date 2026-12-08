import React from 'react';

export default function Privacy() {
  return (
    <div className="py-24 bg-sfondo min-h-screen">
      <div className="max-w-3xl mx-auto px-6">
        <h1 className="text-3xl md:text-4xl font-semibold tracking-tight text-prugna mb-8">
          Privacy Policy
        </h1>
        
        <div className="bg-white p-8 md:p-12 rounded-2xl shadow-sm border border-linee space-y-6 text-testo-soft leading-relaxed">
          <p className="text-sm italic text-champagne border-l-2 border-champagne pl-4 py-1">
            Nota per il titolare: questo è un testo segnaposto. È necessario integrare i dati legali (P.IVA, nome del titolare, ecc.) per rendere la pagina conforme al GDPR.
          </p>

          <section className="space-y-3">
            <h2 className="text-xl font-serif font-semibold text-prugna">1. Titolare del Trattamento</h2>
            <p>
              Il Titolare del trattamento dei dati personali è <strong>[Inserire Ragione Sociale / Nome Titolare]</strong>, con sede legale in Viale della Libertà, 62 — 81030 Lusciano (CE), P.IVA <strong>[Inserire P.IVA]</strong>. 
              Email di contatto: raiacouture.rc@gmail.com.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-serif font-semibold text-prugna">2. Tipologia di dati raccolti</h2>
            <p>
              Attraverso il modulo di contatto presente sul sito, raccogliamo i seguenti dati personali: Nome, numero di telefono, indirizzo email, data preferita per l'appuntamento ed eventuali informazioni aggiuntive fornite volontariamente nel campo messaggio.
            </p>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-serif font-semibold text-prugna">3. Finalità del trattamento</h2>
            <p>
              I dati forniti verranno utilizzati esclusivamente per:
            </p>
            <ul className="list-disc pl-5 space-y-1">
              <li>Rispondere alla richiesta di appuntamento e ricontattare l'utente.</li>
              <li>Gestire l'eventuale rapporto commerciale successivo (creazione dell'abito).</li>
            </ul>
          </section>

          <section className="space-y-3">
            <h2 className="text-xl font-serif font-semibold text-prugna">4. Diritti dell'interessato</h2>
            <p>
              In qualsiasi momento, l'utente può richiedere l'accesso ai propri dati, la rettifica, la cancellazione o la limitazione del trattamento, scrivendo all'indirizzo email sopra indicato.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}