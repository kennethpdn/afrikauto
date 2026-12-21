import React from 'react';
import { MessageCircle, Sparkles } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export default function TopTicker() {
  const { vehicles, whatsappNumber } = useStore();

  const recentArrivals = vehicles
    .filter((v) => v.status !== 'Vendu')
    .slice(0, 3)
    .map((v) => `${v.title} (${v.refCode})`)
    .join('  •  ');

  const cleanPhone = String(whatsappNumber || '').replace(/[^0-9]/g, '');
  const waHref = `https://wa.me/${cleanPhone}?text=${encodeURIComponent(
    'Bonjour AFRIK AUTO, je souhaite des informations sur vos arrivages récents.'
  )}`;

  return (
    <div className="bg-afrik-black text-white border-b border-neutral-800 text-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-9 flex items-center justify-between gap-4 overflow-hidden">
        <div className="flex items-center gap-2 min-w-0">
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-afrik-green text-white font-bold uppercase tracking-wider text-[10px] shrink-0">
            <Sparkles className="w-3 h-3" />
            Arrivages
          </span>
          <p className="truncate text-gray-200 font-medium">
            {recentArrivals || 'Nouveaux véhicules contrôlés et dédouanés disponibles à Cotonou'}
          </p>
        </div>

        <a
          href={waHref}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-afrik-green hover:text-white font-bold tabular-nums shrink-0 transition"
        >
          <MessageCircle className="w-3.5 h-3.5" />
          <span className="hidden sm:inline">WhatsApp :</span>
          <span>{whatsappNumber}</span>
        </a>
      </div>
    </div>
  );
}
