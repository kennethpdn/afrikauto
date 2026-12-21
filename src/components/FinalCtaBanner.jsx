import React, { useState } from 'react';
import { MessageCircle, ArrowRight } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { BUDGET_OPTIONS } from '../config/theme';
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
    <section className="bg-afrik-black text-white py-12 sm:py-16 border-t border-neutral-800">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-neutral-900/90 border border-neutral-800 rounded-3xl p-6 sm:p-10 shadow-2xl">
          <div className="max-w-2xl mb-6">
            <span className="inline-block text-xs font-bold uppercase tracking-wider text-afrik-green mb-2">
              Conseiller disponible 7j/7
            </span>
            <h2 className="font-display text-2xl sm:text-3xl font-black italic uppercase tracking-tight">
              Une voiture vous <span className="text-afrik-green">intéresse ?</span>
            </h2>
            <p className="text-sm sm:text-base text-gray-300 mt-2">
              Indiquez le modèle recherché et votre budget max en FCFA pour recevoir nos meilleures
              propositions directement sur WhatsApp.
            </p>
          </div>

          <form
            onSubmit={handleSubmit}
            className="grid grid-cols-1 sm:grid-cols-12 gap-3"
          >
            <div className="sm:col-span-5">
              <input
                type="text"
                required
                value={desiredModel}
                onChange={(e) => setDesiredModel(e.target.value)}
                placeholder="Modèle souhaité (ex: Toyota RAV4 2020)"
                className="w-full px-4 py-3.5 rounded-xl bg-white text-afrik-black text-sm font-medium focus:outline-none focus:ring-2 focus:ring-afrik-green"
              />
            </div>

            <div className="sm:col-span-4">
              <select
                value={maxBudget}
                onChange={(e) => setMaxBudget(e.target.value)}
                className="w-full px-4 py-3.5 rounded-xl bg-white text-afrik-black text-sm font-medium tabular-nums focus:outline-none focus:ring-2 focus:ring-afrik-green"
              >
                {BUDGET_OPTIONS.map((opt) => (
                  <option key={opt.label} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="sm:col-span-3">
              <button
                type="submit"
                className="w-full h-full min-h-[48px] px-5 py-3.5 rounded-xl bg-afrik-green hover:bg-afrik-green-hover text-white font-extrabold text-sm transition flex items-center justify-center gap-2 shadow-lg shadow-afrik-green/25"
              >
                <MessageCircle className="w-4 h-4 shrink-0" />
                <span>WhatsApp</span>
                <ArrowRight className="w-4 h-4 shrink-0" />
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
