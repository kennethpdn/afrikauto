import React from 'react';
import { Phone, Check } from 'lucide-react';
import AfrikAutoLogo from './AfrikAutoLogo';
import { THEME } from '../config/theme';

export default function Footer() {
  return (
    <footer className="bg-afrik-black text-white border-t border-neutral-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-8 pb-8 border-b border-neutral-800">
          <div className="flex flex-col items-center lg:items-start text-center lg:text-left gap-3">
            <AfrikAutoLogo lightText />
            <div className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold tracking-wider uppercase text-white">
              <span className="w-6 h-6 rounded-full bg-afrik-green flex items-center justify-center">
                <Check className="w-4 h-4 text-white stroke-[3]" />
              </span>
              LEADER DES VENTES AUTOMOBILES AU BÉNIN
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-4 sm:gap-8">
            <a
              href="tel:+22966525070"
              className="flex items-center gap-3 bg-neutral-900 hover:bg-neutral-800 border border-neutral-700 px-5 py-3 rounded-xl transition"
            >
              <Phone className="w-5 h-5 text-afrik-green" />
              <span className="font-bold text-base tabular-nums">
                {THEME.contact.defaultWhatsapp}
              </span>
            </a>
            <a
              href="tel:+22996406171"
              className="flex items-center gap-3 bg-neutral-900 hover:bg-neutral-800 border border-neutral-700 px-5 py-3 rounded-xl transition"
            >
              <Phone className="w-5 h-5 text-afrik-green" />
              <span className="font-bold text-base tabular-nums">
                {THEME.contact.secondaryPhone}
              </span>
            </a>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-gray-400">
          <p>© {new Date().getFullYear()} AFRIK AUTO Bénin. Tous droits réservés.</p>
          <p>
            Cotonou &amp; Abomey-Calavi • Des avantages et réductions spéciales pour les nouveaux clients
          </p>
        </div>
      </div>
    </footer>
  );
}
