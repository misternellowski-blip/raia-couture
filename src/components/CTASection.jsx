import React from 'react';

export default function CTASection() {
  return (
    <section id="contatti" className="py-24 bg-superficie">
      <div className="max-w-4xl mx-auto px-6 text-center space-y-8">
        <h2 className="text-4xl md:text-5xl font-semibold tracking-tight text-prugna">
          Innamorati del tuo abito.
        </h2>
        <p className="text-lg text-testo-soft max-w-xl mx-auto">
          Ti aspettiamo in atelier a Lusciano, su appuntamento. Raccontaci la tua occasione: troveremo insieme il giorno giusto.
        </p>
        
        <div className="flex flex-col sm:flex-row justify-center gap-4 pt-4">
          <a 
            href="tel:+393383213773" 
            className="bg-prugna text-white px-8 py-4 rounded-full font-medium hover:bg-prugna-scuro transition-colors shadow-sm"
          >
            Chiama ORA: +39 338 321 3773
          </a>
          <a 
            href="https://wa.me/393383213773?text=Ciao%20Raia%20Couture,%20vorrei%20prenotare%20un%20appuntamento%20per%20un%20abito%20su%20misura." 
            target="_blank" 
            rel="noopener noreferrer"
            className="border border-prugna text-prugna px-8 py-4 rounded-full font-medium hover:bg-prugna-tenue transition-colors flex items-center justify-center gap-2"
          >
            Scrivici su WhatsApp
          </a>
        </div>

        <div className="pt-12 text-sm text-testo-soft space-y-2">
          <p>Viale della Libertà, 62 — 81030 Lusciano (CE)</p>
          <p>Su appuntamento · raiacouture.rc@gmail.com</p>
        </div>
      </div>
    </section>
  );
}