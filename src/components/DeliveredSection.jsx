import React from 'react';
import { MapPin, CheckCircle2 } from 'lucide-react';
import { formatFCFA } from '../utils/format';
import VehicleImage from './VehicleImage';

export default function DeliveredSection({ vehicles, onSelectVehicle }) {
  const soldVehicles = vehicles.filter((v) => v.status === 'Vendu').slice(0, 4);

  if (soldVehicles.length === 0) return null;

  return (
    <section className="bg-white border-t border-afrik-border py-12 sm:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-8">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-afrik-accent mb-1">
              <CheckCircle2 className="w-4 h-4" />
              <span>Preuve de confiance</span>
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-black italic uppercase tracking-tight text-afrik-black">
              Déjà livrées <span className="text-afrik-green">ces dernières semaines</span>
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-afrik-muted">
            Des clients satisfaits à Cotonou, Abomey-Calavi et Porto-Novo.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {soldVehicles.map((vehicle) => (
            <article
              key={vehicle.id}
              onClick={() => onSelectVehicle(vehicle)}
              className="group bg-afrik-surface border border-afrik-border rounded-2xl overflow-hidden hover:shadow-lg transition cursor-pointer flex flex-col"
            >
              <div className="relative aspect-[16/10] bg-afrik-surface overflow-hidden">
                <VehicleImage
                  src={vehicle.image}
                  alt={vehicle.title}
                  className="w-full h-full object-cover opacity-90 group-hover:scale-105 transition-transform duration-500"
                />
                <span className="absolute top-3 left-3 px-3 py-1 rounded-full text-xs font-extrabold uppercase tracking-wide bg-afrik-accent text-white shadow-md">
                  VENDUE
                </span>
                <span className="absolute top-3 right-3 px-2 py-0.5 rounded-md bg-afrik-black/75 text-white text-[11px] font-semibold">
                  {vehicle.refCode}
                </span>
              </div>

              <div className="p-4 flex-1 flex flex-col">
                <h3 className="font-display text-sm sm:text-base font-bold text-afrik-black leading-snug mb-1">
                  {vehicle.title}
                </h3>
                <p className="text-xs text-afrik-muted flex items-center gap-1 mb-3">
                  <MapPin className="w-3.5 h-3.5 text-afrik-green shrink-0" />
                  <span className="truncate">{vehicle.location}</span>
                </p>
                <div className="mt-auto pt-2 border-t border-afrik-border flex items-center justify-between text-xs">
                  <span className="font-display font-extrabold text-afrik-black tabular-nums">
                    {formatFCFA(vehicle.price)}
                  </span>
                  <span className="text-afrik-muted tabular-nums">{vehicle.year}</span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
