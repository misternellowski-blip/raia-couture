import React from 'react';
import { Link } from 'react-router-dom';

export default function Processo() {
  const steps = [
    { num: "01", title: "L'appuntamento", desc: "Ci sentiamo al telefono o via messaggio e fissiamo un incontro in atelier a Lusciano. Porti ispirazioni, foto, idee sul grande giorno." },
    { num: "02", title: "Le misure e lo stile", desc: "Prendiamo le misure e definiamo insieme linea, scollo, maniche, lunghezza e tessuto. Qui nasce il progetto del tuo abito." },
    { num: "03", title: "La costruzione", desc: "L'abito prende forma in sartoria: taglio, imbastitura e prima prova. Puoi vedere il tuo abito nascere passo dopo passo." },
    { num: "04", title: "Le prove", desc: "Una o più prove per perfezionare vestibilità e movimento. Piccole modifiche finché tutto calza come deve. L'ultimo ritocco e sei pronta." }
  ];

  return (
    <div className="py-24 bg-superficie min-h-screen">
      <div className="max-w-5xl mx-auto px-6">
        <div className="text-center mb-20 space-y-4">
          <h1 className="text-4xl md:text-5xl font-semibold tracking-tight text-prugna">
            Come lavoriamo
          </h1>
          <p className="text-lg text-testo-soft max-w-2xl mx-auto">
            Un percorso artigianale, passo dopo passo, per creare un capo che ti rappresenti fino in fondo.
          </p>
        </div>

        <div className="space-y-12">
          {steps.map((step, index) => (
            <div key={index} className="flex flex-col md:flex-row gap-8 items-start">
              <div className="text-6xl font-serif text-champagne font-semibold shrink-0 md:w-32">
                {step.num}
              </div>
              <div className="pt-2">
                <h3 className="text-2xl font-serif font-semibold text-prugna mb-3">{step.title}</h3>
                <p className="text-testo-soft text-lg leading-relaxed">{step.desc}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-20 text-center">
          <Link to="/#contatti" className="inline-block bg-prugna text-white px-8 py-4 rounded-full font-medium hover:bg-prugna-scuro transition-colors shadow-sm">
            Inizia il tuo percorso
          </Link>
        </div>
      </div>
    </div>
  );
}