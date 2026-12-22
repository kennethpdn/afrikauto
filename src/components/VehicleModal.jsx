import React, { useEffect } from 'react';
import { X, MapPin, MessageCircle, ExternalLink, KeyRound } from 'lucide-react';
import { formatFCFA, getStatusBadgeStyle } from '../utils/format';
import VehicleImage from './VehicleImage';

export default function VehicleModal({ vehicle, onClose, onWhatsApp, onRent }) {
  useEffect(() => {
    if (!vehicle) return undefined;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [vehicle, onClose]);

  if (!vehicle) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-0 sm:p-4"
      onClick={onClose}
    >
      <div
        className="bg-white w-full sm:max-w-3xl h-full sm:h-auto sm:max-h-[90vh] sm:rounded-3xl overflow-y-auto shadow-2xl flex flex-col relative"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative aspect-[16/10] bg-afrik-surface shrink-0">
          <VehicleImage
            src={vehicle.image}
            alt={vehicle.title}
            loading="eager"
            className="w-full h-full object-cover"
          />
          <button
            type="button"
            aria-label="Fermer la fiche"
            onClick={onClose}
            className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/95 text-afrik-black flex items-center justify-center shadow-lg hover:bg-white transition"
          >
            <X className="w-5 h-5" />
          </button>
          <span
            className={`absolute top-4 left-4 px-3.5 py-1.5 rounded-full text-xs font-bold shadow-md ${getStatusBadgeStyle(
              vehicle.status
            )}`}
          >
            {vehicle.status}
          </span>
        </div>

        <div className="p-6 sm:p-8 flex-1 pb-24 sm:pb-8">
          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2 mb-4">
            <div>
              <span className="text-xs font-bold text-afrik-green uppercase tracking-wider">
                Réf. {vehicle.refCode} • {vehicle.customsStatus}
              </span>
              <h2 className="font-display text-2xl sm:text-3xl font-black text-afrik-black mt-1">
                {vehicle.title}
              </h2>
              <p className="text-sm text-afrik-muted flex items-center gap-1.5 mt-1">
                <MapPin className="w-4 h-4 text-afrik-green shrink-0" />
                <span>{vehicle.location}</span>
              </p>
            </div>
            <div className="font-display text-2xl sm:text-3xl font-black text-afrik-black tabular-nums">
              {formatFCFA(vehicle.price)}
            </div>
          </div>

          <p className="text-sm sm:text-base text-afrik-muted leading-relaxed mb-6">
            {vehicle.description}
          </p>

          <div className="bg-afrik-surface rounded-2xl p-4 sm:p-5 border border-afrik-border mb-6">
            <h3 className="text-xs font-bold uppercase tracking-wider text-afrik-black mb-3">
              Fiche technique complète
            </h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 text-sm">
              <div>
                <div className="text-xs text-afrik-muted">Marque</div>
                <div className="font-bold text-afrik-black">{vehicle.brand}</div>
              </div>
              <div>
                <div className="text-xs text-afrik-muted">Modèle</div>
                <div className="font-bold text-afrik-black">{vehicle.model}</div>
              </div>
              <div>
                <div className="text-xs text-afrik-muted">Année</div>
                <div className="font-bold text-afrik-black tabular-nums">{vehicle.year}</div>
              </div>
              <div>
                <div className="text-xs text-afrik-muted">Kilométrage</div>
                <div className="font-bold text-afrik-black tabular-nums">
                  {Number(vehicle.mileage).toLocaleString('fr-FR')} km
                </div>
              </div>
              <div>
                <div className="text-xs text-afrik-muted">Boîte de vitesse</div>
                <div className="font-bold text-afrik-black">{vehicle.transmission}</div>
              </div>
              <div>
                <div className="text-xs text-afrik-muted">Carburant</div>
                <div className="font-bold text-afrik-black">{vehicle.fuel}</div>
              </div>
              <div>
                <div className="text-xs text-afrik-muted">Couleur</div>
                <div className="font-bold text-afrik-black">{vehicle.color || 'N/C'}</div>
              </div>
              <div>
                <div className="text-xs text-afrik-muted">Puissance fiscale</div>
                <div className="font-bold text-afrik-black">{vehicle.power || 'N/C'}</div>
              </div>
              <div>
                <div className="text-xs text-afrik-muted">Intérêt clients</div>
                <div className="font-bold text-afrik-green tabular-nums">
                  {vehicle.whatsappClicks} clics WhatsApp
                </div>
              </div>
            </div>
          </div>

          {/* Bouton CTA sticky bas (particulièrement visible en mobile) */}
          <div className="fixed sm:sticky bottom-0 left-0 right-0 bg-white/95 backdrop-blur border-t sm:border-t-0 border-afrik-border p-4 sm:p-0 sm:pt-3 sm:pb-1 flex flex-col sm:flex-row gap-2.5">
            {vehicle.is_for_rent && onRent && (
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onRent(vehicle);
                }}
                className="sm:w-auto px-5 py-3.5 sm:py-4 rounded-2xl border-2 border-afrik-black text-afrik-black hover:bg-afrik-black hover:text-white font-extrabold text-sm sm:text-base flex items-center justify-center gap-2 transition shrink-0"
              >
                <KeyRound className="w-5 h-5 text-afrik-green" />
                <span>Louer ce véhicule</span>
              </button>
            )}
            <button
              type="button"
              onClick={(e) => onWhatsApp(vehicle, e)}
              className="flex-1 py-3.5 sm:py-4 rounded-2xl bg-afrik-green hover:bg-afrik-green-hover text-white font-extrabold text-base flex items-center justify-center gap-2.5 shadow-xl shadow-afrik-green/25 transition"
            >
              <MessageCircle className="w-6 h-6" />
              <span>Discuter sur WhatsApp</span>
              <ExternalLink className="w-4 h-4 opacity-80" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
