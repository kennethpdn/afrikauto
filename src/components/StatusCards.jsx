import React from 'react';
import { CheckCircle2, Ship, Globe2, ArrowRight } from 'lucide-react';

const CARDS = [
  {
    status: 'Disponible',
    title: 'Disponibles à Cotonou',
    subtitle: 'Prêtes à être visitées et livrées immédiatement.',
    icon: CheckCircle2,
    badgeClass: 'bg-afrik-green/15 text-afrik-green'
  },
  {
    status: 'En transit',
    title: 'Bientôt à Cotonou / En transit',
    subtitle: 'En cours d’acheminement vers le Port de Cotonou.',
    icon: Ship,
    badgeClass: 'bg-afrik-black/10 text-afrik-black'
  },
  {
    status: 'Sur commande',
    title: 'Sur commande',
    subtitle: 'Importation directe selon votre modèle et budget.',
    icon: Globe2,
    badgeClass: 'bg-amber-500/15 text-amber-700'
  }
];

export default function StatusCards({ vehicles, activeStatus, onSelectStatus }) {
  const getCount = (status) => vehicles.filter((v) => v.status === status).length;

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-6 sm:-mt-8 relative z-10 mb-4">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {CARDS.map((card) => {
          const Icon = card.icon;
          const isActive = activeStatus === card.status;
          const count = getCount(card.status);

          return (
            <button
              key={card.status}
              type="button"
              onClick={() => onSelectStatus(card.status)}
              className={`text-left bg-white rounded-2xl p-5 border transition-all shadow-md hover:shadow-lg flex items-start justify-between gap-4 group ${
                isActive
                  ? 'border-afrik-green ring-2 ring-afrik-green/25'
                  : 'border-afrik-border hover:border-afrik-green/50'
              }`}
            >
              <div className="flex items-start gap-3.5">
                <div
                  className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 ${card.badgeClass}`}
                >
                  <Icon className="w-5 h-5" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h2 className="font-display text-sm sm:text-base font-extrabold text-afrik-black group-hover:text-afrik-green transition">
                      {card.title}
                    </h2>
                  </div>
                  <p className="text-xs text-afrik-muted mt-1 leading-relaxed">
                    {card.subtitle}
                  </p>
                  <span className="inline-flex items-center gap-1 mt-2.5 text-xs font-bold text-afrik-green tabular-nums">
                    <span>
                      {count} véhicule{count > 1 ? 's' : ''}
                    </span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                  </span>
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
}
