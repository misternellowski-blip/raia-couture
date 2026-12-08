import React from 'react';

export default function Services() {
  const services = [
    {
      title: "Abiti da cerimonia",
      desc: "Abiti pensati per matrimoni, battesimi, lauree e grandi occasioni: linee che valorizzano la figura e dettagli su misura.",
    },
    {
      title: "Creazione su misura",
      desc: "Dalla scelta del tessuto al cartamodello: realizziamo l'abito che hai immaginato, modificando ogni dettaglio.",
    },
    {
      title: "Prove e rifiniture",
      desc: "Più prove in atelier per affinare vestibilità, lunghezza e comfort — fino a sentirti a tuo agio.",
    }
  ];

  return (
    <section id="servizi" className="py-24 bg-superficie">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-3xl md:text-4xl font-semibold tracking-tight">I nostri servizi</h2>
          <p className="text-testo-soft max-w-2xl mx-auto">
            Un percorso sartoriale completo, pensato per accompagnarti in ogni fase della creazione del tuo abito.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div 
              key={index} 
              className="group bg-white rounded-2xl p-8 border border-linee shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-1 flex flex-col"
            >
              {/* Placeholder per immagine card */}
              <div className="w-full aspect-[4/3] bg-sfondo rounded-xl mb-6 flex items-center justify-center border border-linee/50">
                <span className="text-champagne font-serif italic">Immagine</span>
              </div>
              
              <h3 className="text-2xl font-serif font-semibold text-prugna mb-3">{service.title}</h3>
              <p className="text-testo-soft leading-relaxed mb-6 flex-grow">{service.desc}</p>
              
              <a href="#contatti" className="text-prugna font-medium inline-flex items-center gap-2 group-hover:text-champagne transition-colors">
                Scopri di più
                <span aria-hidden="true">&rarr;</span>
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}