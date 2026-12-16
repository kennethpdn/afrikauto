import React from 'react';
import { Phone, Check } from 'lucide-react';
import AfrikAutoLogo from './AfrikAutoLogo';
import { THEME } from '../config/theme';

function SocialIcon({ id }) {
  switch (id) {
    case 'tiktok':
      return (
        <svg viewBox="0 0 448 512" className="w-4 h-4 fill-current" aria-hidden="true">
          <path d="M448 209.9a210.1 210.1 0 0 1 -122.8-39.3V349.4A162.6 162.6 0 1 1 185 188.3V278.2a74.6 74.6 0 1 0 52.2 71.2V0l88 0a121.2 121.2 0 0 0 1.9 22.2h0A122.2 122.2 0 0 0 381 102.4a121.4 121.4 0 0 0 67 20.1z" />
        </svg>
      );
    case 'instagram':
      return (
        <svg viewBox="0 0 448 512" className="w-4 h-4 fill-current" aria-hidden="true">
          <path d="M224.1 141c-63.6 0-114.9 51.3-114.9 114.9s51.3 114.9 114.9 114.9S339 319.5 339 255.9 287.7 141 224.1 141zm0 189.6c-41.1 0-74.7-33.5-74.7-74.7s33.5-74.7 74.7-74.7 74.7 33.5 74.7 74.7-33.6 74.7-74.7 74.7zm146.4-194.3c0 14.9-12 26.8-26.8 26.8-14.9 0-26.8-12-26.8-26.8s12-26.8 26.8-26.8 26.8 12 26.8 26.8zm76.1 27.2c-1.7-35.9-9.9-67.7-36.2-93.9-26.2-26.2-58-34.4-93.9-36.2-37-2.1-147.9-2.1-184.9 0-35.8 1.7-67.6 9.9-93.9 36.1s-34.4 58-36.2 93.9c-2.1 37-2.1 147.9 0 184.9 1.7 35.9 9.9 67.7 36.2 93.9s58 34.4 93.9 36.2c37 2.1 147.9 2.1 184.9 0 35.9-1.7 67.7-9.9 93.9-36.2 26.2-26.2 34.4-58 36.2-93.9 2.1-37 2.1-147.8 0-184.8zM398.8 388c-7.8 19.6-22.9 34.7-42.6 42.6-29.5 11.7-99.5 9-132.1 9s-102.7 2.6-132.1-9c-19.6-7.8-34.7-22.9-42.6-42.6-11.7-29.5-9-99.5-9-132.1s-2.6-102.7 9-132.1c7.8-19.6 22.9-34.7 42.6-42.6 29.5-11.7 99.5-9 132.1-9s102.7-2.6 132.1 9c19.6 7.8 34.7 22.9 42.6 42.6 11.7 29.5 9 99.5 9 132.1s2.7 102.7-9 132.1z" />
        </svg>
      );
    case 'facebook':
      return (
        <svg viewBox="0 0 320 512" className="w-4 h-4 fill-current" aria-hidden="true">
          <path d="M80 299.3V512H196V299.3h86.5l18-97.8H196V166.9c0-51.7 20.3-71.5 72.7-71.5c16.3 0 29.4 .4 37 1.2V7.9C291.4 4 256.4 0 236.2 0C129.3 0 80 50.5 80 159.4v42.1H14v97.8H80z" />
        </svg>
      );
    default:
      return null;
  }
}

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

          <div className="flex flex-col items-center lg:items-end gap-4">
            <div className="flex flex-col sm:flex-row items-center gap-4">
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

            <div className="flex items-center gap-3">
              <span className="text-xs font-semibold uppercase tracking-wider text-gray-400">
                Suivez-nous :
              </span>
              {THEME.socials.map((social) => (
                <a
                  key={social.id}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`AFRIK AUTO sur ${social.name}`}
                  title={social.name}
                  className="w-10 h-10 rounded-xl bg-neutral-900 border border-neutral-700 text-white hover:bg-afrik-green hover:border-afrik-green transition flex items-center justify-center shadow-sm"
                >
                  <SocialIcon id={social.id} />
                </a>
              ))}
            </div>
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
