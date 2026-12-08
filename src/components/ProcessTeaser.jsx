import React from 'react';

export default function ProcessTeaser() {
  const steps = [
    { num: "01", title: "L'appuntamento", desc: "Ci incontriamo in atelier a Lusciano per ascoltare le tue idee e il tuo stile." },
    { num: "02", title: "Misure e stile", desc: "Definiamo insieme linea, scollo, lunghezza e tessuto del tuo abito." },
    { num: "03", title: "La costruzione", desc: "L'abito prende forma in sartoria con taglio e imbastitura." },
    { num: "04", title: "Le prove", desc: "Perfezioniamo la vestibilità fino al tuo ultimo ritocco." }
  ];

  return (
    <section id="processo" className="py-24 bg-sfondo">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div className="max-w-2xl space-y-4">
            <h2 className="text-3xl md:text-4xl font-semibold tracking-tight">Come lavoriamo</h2>
            <p className="text-testo-soft">
              Un processo artigianale, passo dopo passo, per creare un capo che ti rappresenti fino in fondo.
            </p>
          </div>
          <a href="/processo" className="border border-prugna text-prugna px-6 py-3 rounded-full text-sm font-medium hover:bg-prugna hover:text-white transition-colors shrink-0">
            Scopri tutti i dettagli
          </a>
        </div>

        <div className="grid md:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <div key={index} className="relative">
              <div className="text-5xl font-serif text-blush mb-4 font-semibold">{step.num}</div>
              <h3 className="text-xl font-serif font-semibold text-prugna mb-2">{step.title}</h3>
              <p className="text-sm text-testo-soft leading-relaxed">{step.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}