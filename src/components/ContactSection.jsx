import React, { useState } from 'react';

export default function ContactSection() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
  };

  return (
    <section id="contatti" className="py-24 bg-superficie border-t border-linee">
      <div className="max-w-7xl mx-auto px-6">
        
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-4xl md:text-5xl font-semibold tracking-tight text-prugna">
            Prenota il tuo appuntamento
          </h2>
          <p className="text-lg text-testo-soft max-w-2xl mx-auto">
            Ti aspettiamo in atelier a Lusciano, su appuntamento. Raccontaci la tua occasione: ti richiamiamo per trovare il giorno giusto.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-16">
          
          {/* Colonna Sinistra: Form */}
          <div className="bg-white p-8 md:p-10 rounded-2xl shadow-sm border border-linee">
            {submitted ? (
              <div className="h-full flex flex-col items-center justify-center text-center space-y-4 py-12">
                <div className="w-16 h-16 bg-prugna-tenue text-prugna rounded-full flex items-center justify-center text-3xl">✓</div>
                <h3 className="text-2xl font-serif text-prugna">Grazie!</h3>
                <p className="text-testo-soft">Ti ricontattiamo al più presto al numero indicato.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="space-y-1">
                    <label htmlFor="nome" className="text-sm font-medium text-testo">Nome *</label>
                    <input type="text" id="nome" required className="w-full rounded-md border border-linee bg-sfondo px-4 py-3 text-testo focus:border-prugna focus:outline-none focus:ring-1 focus:ring-prugna transition-colors" placeholder="Il tuo nome" />
                  </div>
                  <div className="space-y-1">
                    <label htmlFor="telefono" className="text-sm font-medium text-testo">Telefono *</label>
                    <input type="tel" id="telefono" required className="w-full rounded-md border border-linee bg-sfondo px-4 py-3 text-testo focus:border-prugna focus:outline-none focus:ring-1 focus:ring-prugna transition-colors" placeholder="Il tuo numero" />
                  </div>
                </div>

                <div className="space-y-1">
                  <label htmlFor="email" className="text-sm font-medium text-testo">Email</label>
                  <input type="email" id="email" className="w-full rounded-md border border-linee bg-sfondo px-4 py-3 text-testo focus:border-prugna focus:outline-none focus:ring-1 focus:ring-prugna transition-colors" placeholder="La tua email (opzionale)" />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="space-y-1">
                    <label htmlFor="occasione" className="text-sm font-medium text-testo">Occasione</label>
                    <select id="occasione" className="w-full rounded-md border border-linee bg-sfondo px-4 py-3 text-testo focus:border-prugna focus:outline-none focus:ring-1 focus:ring-prugna transition-colors appearance-none">
                      <option value="matrimonio">Matrimonio</option>
                      <option value="cerimonia">Altra cerimonia</option>
                      <option value="altro">Altro</option>
                    </select>
                  </div>
                  <div className="space-y-1">
                    <label htmlFor="data" className="text-sm font-medium text-testo">Data preferita</label>
                    <input type="date" id="data" className="w-full rounded-md border border-linee bg-sfondo px-4 py-3 text-testo focus:border-prugna focus:outline-none focus:ring-1 focus:ring-prugna transition-colors" />
                  </div>
                </div>

                <div className="space-y-1">
                  <label htmlFor="messaggio" className="text-sm font-medium text-testo">Messaggio</label>
                  <textarea id="messaggio" rows="3" className="w-full rounded-md border border-linee bg-sfondo px-4 py-3 text-testo focus:border-prugna focus:outline-none focus:ring-1 focus:ring-prugna transition-colors resize-none" placeholder="Raccontaci qualcosa in più..."></textarea>
                </div>

                <div className="flex items-start gap-3 pt-2">
                  <input type="checkbox" id="privacy" required className="mt-1 accent-prugna" />
                  <label htmlFor="privacy" className="text-sm text-testo-soft leading-snug">
                    Acconsento al trattamento dei dati personali secondo la Privacy Policy. *
                  </label>
                </div>

                <button type="submit" className="w-full bg-prugna text-white px-8 py-4 rounded-full font-medium hover:bg-prugna-scuro transition-colors shadow-sm mt-4">
                  Richiedi appuntamento
                </button>
              </form>
            )}
          </div>

          {/* Colonna Destra: Informazioni, CTA Rapide e Mappa */}
          <div className="flex flex-col space-y-8">
            <div className="space-y-6">
              <h3 className="text-2xl font-serif font-semibold text-prugna">Preferisci parlarne subito?</h3>
              <div className="flex flex-col sm:flex-row gap-4">
                <a href="tel:+393383213773" className="flex-1 flex items-center justify-center gap-2 bg-prugna text-white px-6 py-4 rounded-full font-medium hover:bg-prugna-scuro transition-colors text-center">
                  Chiama ORA
                </a>
                <a href="https://wa.me/393383213773?text=Ciao%20Raia%20Couture,%20vorrei%20prenotare%20un%20appuntamento%20per%20un%20abito%20su%20misura." target="_blank" rel="noopener noreferrer" className="flex-1 flex items-center justify-center gap-2 border border-prugna text-prugna px-6 py-4 rounded-full font-medium hover:bg-prugna-tenue transition-colors text-center">
                  WhatsApp
                </a>
              </div>
            </div>

            <div className="bg-sfondo p-8 rounded-2xl border border-linee space-y-6">
              <div className="space-y-4 text-testo-soft">
                <h4 className="font-serif font-semibold text-prugna text-lg">Dove siamo</h4>
                <ul className="space-y-3 text-sm">
                  <li className="flex items-start gap-3">
                    <span className="text-champagne mt-0.5">📍</span>
                    <div>
                      <span>Viale della Libertà, 62<br />81030 Lusciano (CE)</span>
                      <a href="https://maps.app.goo.gl/op3Bhened6GwxgQR9" target="_blank" rel="noopener noreferrer" className="block mt-1 text-xs text-prugna underline hover:text-champagne transition-colors">
                        Apri in Google Maps
                      </a>
                    </div>
                  </li>
                  <li className="flex items-center gap-3">
                    <span className="text-champagne">📞</span>
                    <a href="tel:+393383213773" className="hover:text-prugna transition-colors">+39 338 321 3773</a>
                  </li>
                  <li className="flex items-center gap-3">
                    <span className="text-champagne">✉️</span>
                    <a href="mailto:raiacouture.rc@gmail.com" className="hover:text-prugna transition-colors">raiacouture.rc@gmail.com</a>
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="text-champagne mt-0.5">🕒</span>
                    <span>Su appuntamento<br /><span className="text-xs italic">(Orari da confermare)</span></span>
                  </li>
                </ul>
              </div>

              {/* Mappa integrata e responsive */}
              <div className="w-full h-64 md:h-72 rounded-xl overflow-hidden border border-linee shadow-sm">
                <iframe 
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3012.8978258214975!2d14.186235799999997!3d40.9618171!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x133b03faa4f7f76d%3A0xa2c147fc97a35fdb!2sRaia%20Couture%20-%20Abiti%20su%20misura!5e0!3m2!1sit!2sit!4v1796666016022!5m2!1sit!2sit" 
                  width="100%" 
                  height="100%" 
                  style={{ border: 0 }} 
                  allowFullScreen="" 
                  loading="lazy" 
                  referrerPolicy="strict-origin-when-cross-origin"
                  title="Mappa Raia Couture"
                ></iframe>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}