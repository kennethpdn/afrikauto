import React, { useState } from 'react';
import { MessageCircle } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { buildCustomInquiryWhatsAppUrl } from '../utils/format';

export default function FinalCtaBanner() {
  const { whatsappNumber, showToast } = useStore();
  const [desiredModel, setDesiredModel] = useState('');
  const [maxBudget, setMaxBudget] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    const url = buildCustomInquiryWhatsAppUrl(whatsappNumber, desiredModel, maxBudget);
    window.open(url, '_blank', 'noopener,noreferrer');
    showToast('Redirection WhatsApp ouverte avec votre recherche');
  };

  return (
    <section className="bg-white pb-12 sm:pb-16 pt-2">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-[#050505] rounded-3xl overflow-hidden relative px-6 py-16 md:py-24 text-center shadow-2xl">
          {/* Arcs lumineux verts décoratifs (gauche et droite) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -left-24 -bottom-28 md:-bottom-20 w-64 h-64 md:w-80 md:h-80 rounded-full border-[32px] md:border-[48px] border-[#1FB914]/30 blur-[2px] opacity-40 sm:opacity-90 [mask-image:linear-gradient(to_top,black_35%,transparent)]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 -top-28 md:-top-20 w-64 h-64 md:w-80 md:h-80 rounded-full border-[32px] md:border-[48px] border-[#1FB914]/30 blur-[2px] opacity-40 sm:opacity-90 [mask-image:linear-gradient(to_bottom,black_35%,transparent)]"
          />

          {/* Halo diffus centré derrière le titre */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-72 h-72 md:w-96 md:h-96 rounded-full bg-[#1FB914]/15 blur-3xl"
          />

          {/* Contenu centré */}
          <div className="relative z-10 max-w-2xl mx-auto">
            <div className="inline-flex items-center gap-2 bg-white/10 border border-white/15 text-xs text-white/90 px-4 py-1.5 rounded-full">
              <span className="bg-[#1FB914] w-2 h-2 rounded-full" />
              <span>Recherche sur mesure • Bénin</span>
            </div>

            <h2 className="font-display font-extrabold text-3xl md:text-5xl leading-tight mt-5 bg-gradient-to-b from-white to-gray-300 bg-clip-text text-transparent">
              Une voiture vous intéresse ?
            </h2>

            <p className="font-sans text-sm md:text-base text-white/70 mt-4 max-w-lg mx-auto leading-relaxed">
              Indiquez-nous le modèle souhaité et votre budget en FCFA : nous vous répondons
              rapidement sur WhatsApp avec nos meilleures options.
            </p>

            <form
              onSubmit={handleSubmit}
              className="mt-8 flex flex-col sm:flex-row gap-3 items-stretch justify-center"
            >
              <input
                type="text"
                required
                maxLength={100}
                value={desiredModel}
                onChange={(e) => setDesiredModel(e.target.value)}
                placeholder="Modèle souhaité (ex: Toyota RAV4)"
                className="sm:flex-1 bg-white/10 border border-white/15 text-white placeholder-white/50 rounded-xl px-4 py-3 text-sm focus:border-[#1FB914] focus:outline-none transition"
              />

              <input
                type="number"
                min={500000}
                max={500000000}
                step={100000}
                value={maxBudget}
                onChange={(e) => setMaxBudget(e.target.value)}
                placeholder="Budget max (FCFA)"
                className="sm:w-48 bg-white/10 border border-white/15 text-white placeholder-white/50 rounded-xl px-4 py-3 text-sm tabular-nums focus:border-[#1FB914] focus:outline-none transition"
              />

              <button
                type="submit"
                className="bg-[#1FB914] hover:bg-[#17910F] text-white font-semibold rounded-xl px-6 py-3 shadow-lg shadow-[#1FB914]/25 transition inline-flex items-center justify-center gap-2 whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4 shrink-0" />
                <span>Discuter sur WhatsApp</span>
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
