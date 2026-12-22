import React from 'react';
import { Calendar, Settings, Fuel, MapPin, MessageCircle, KeyRound } from 'lucide-react';
import { formatFCFA, getStatusBadgeStyle } from '../utils/format';
import VehicleImage from './VehicleImage';

export default function VehicleCard({ vehicle, onSelect, onWhatsApp, onRent }) {
  return (
    <article
      onClick={() => onSelect(vehicle)}
      className="group bg-white border border-afrik-border rounded-2xl overflow-hidden shadow-sm hover:shadow-xl hover:border-afrik-green/40 transition-all duration-300 flex flex-col cursor-pointer"
    >
      <div className="relative aspect-[16/10] bg-afrik-surface overflow-hidden">
        <VehicleImage
          src={vehicle.image}
          alt={vehicle.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <span
          className={`absolute top-3 left-3 px-3 py-1 rounded-full text-xs font-bold shadow-md ${getStatusBadgeStyle(
            vehicle.status
          )}`}
        >
          {vehicle.status}
        </span>
        {vehicle.is_for_rent && (
          <span className="absolute bottom-3 left-3 px-2.5 py-1 rounded-full bg-white/95 backdrop-blur text-afrik-black text-[11px] font-bold shadow-md flex items-center gap-1">
            <KeyRound className="w-3 h-3 text-afrik-green" />
            <span>Location disponible</span>
          </span>
        )}
        <span className="absolute top-3 right-3 px-2.5 py-1 rounded-lg bg-afrik-black/75 backdrop-blur text-white text-[11px] font-semibold">
          {vehicle.refCode}
        </span>
      </div>

      <div className="p-5 flex-1 flex flex-col">
        <div className="flex items-start justify-between gap-2 mb-1">
          <h3 className="font-display text-lg font-bold text-afrik-black group-hover:text-afrik-green transition leading-snug">
            {vehicle.title}
          </h3>
        </div>
        <p className="text-xs text-afrik-muted flex items-center gap-1 mb-4">
          <MapPin className="w-3.5 h-3.5 text-afrik-green shrink-0" />
          <span>
            {vehicle.location} • {vehicle.customsStatus}
          </span>
        </p>

        <div className="grid grid-cols-3 gap-2 py-3 px-3 bg-afrik-surface rounded-xl mb-5 text-xs font-medium text-afrik-muted">
          <div className="flex flex-col items-center gap-1 text-center">
            <Calendar className="w-4 h-4 text-afrik-black" />
            <span className="tabular-nums">{vehicle.year}</span>
          </div>
          <div className="flex flex-col items-center gap-1 text-center border-x border-afrik-border">
            <Settings className="w-4 h-4 text-afrik-black" />
            <span className="truncate max-w-full">{vehicle.transmission}</span>
          </div>
          <div className="flex flex-col items-center gap-1 text-center">
            <Fuel className="w-4 h-4 text-afrik-black" />
            <span>{vehicle.fuel}</span>
          </div>
        </div>

        <div className="mt-auto">
          <div className="font-display text-2xl font-extrabold text-afrik-black mb-4 tabular-nums">
            {formatFCFA(vehicle.price)}
          </div>
          <div className="grid grid-cols-2 gap-2.5">
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onSelect(vehicle);
              }}
              className="py-2.5 px-3 rounded-xl border border-afrik-black text-afrik-black text-xs sm:text-sm font-bold hover:bg-afrik-black hover:text-white transition"
            >
              Voir détails
            </button>
            <button
              type="button"
              onClick={(e) => onWhatsApp(vehicle, e)}
              className="py-2.5 px-3 rounded-xl bg-afrik-green hover:bg-afrik-green-hover text-white text-xs sm:text-sm font-bold transition flex items-center justify-center gap-1.5 shadow-sm"
            >
              <MessageCircle className="w-4 h-4" />
              WhatsApp
            </button>
          </div>
          {vehicle.is_for_rent && onRent && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onRent(vehicle);
              }}
              className="mt-2.5 w-full py-2 px-3 rounded-xl bg-afrik-surface hover:bg-afrik-green/10 border border-afrik-border hover:border-afrik-green/40 text-afrik-black text-xs font-bold transition flex items-center justify-center gap-1.5"
            >
              <KeyRound className="w-3.5 h-3.5 text-afrik-green" />
              <span>Louer ce véhicule</span>
            </button>
          )}
        </div>
      </div>
    </article>
  );
}
