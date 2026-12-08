import React from 'react';

export default function QuoteSection() {
  return (
    <section className="py-24 bg-prugna text-white relative overflow-hidden">
      <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
        <span className="block text-champagne text-6xl font-serif leading-none mb-6">“</span>
        <p className="text-2xl md:text-3xl font-serif italic leading-snug mb-8 text-superficie">
          Realizzare un abito su misura significa scegliere e modificare i dettagli. 
          Significa creare qualcosa che parli di te.
        </p>
        <span className="text-sm font-sans uppercase tracking-widest text-champagne font-medium">
          Raia Couture
        </span>
      </div>
    </section>
  );
}