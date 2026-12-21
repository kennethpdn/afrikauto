import React from 'react';
import { BUDGET_OPTIONS } from '../config/theme';

export default function VehicleFilters({
  brands,
  selectedBrand,
  onBrandChange,
  selectedTransmission,
  onTransmissionChange,
  selectedFuel,
  onFuelChange,
  selectedStatus,
  onStatusChange,
  maxBudget,
  onMaxBudgetChange
}) {
  return (
    <div className="bg-afrik-surface border border-afrik-border rounded-2xl p-4 mb-8 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3">
      <div>
        <label className="block text-[11px] font-bold uppercase tracking-wider text-afrik-muted mb-1.5">
          Marque
        </label>
        <select
          value={selectedBrand}
          onChange={(e) => onBrandChange(e.target.value)}
          className="w-full px-3 py-2.5 rounded-xl bg-white border border-afrik-border text-sm font-medium focus:outline-none focus:ring-2 focus:ring-afrik-green"
        >
          {brands.map((b) => (
            <option key={b} value={b}>
              {b}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label className="block text-[11px] font-bold uppercase tracking-wider text-afrik-muted mb-1.5">
          Boîte de vitesse
        </label>
        <select
          value={selectedTransmission}
          onChange={(e) => onTransmissionChange(e.target.value)}
          className="w-full px-3 py-2.5 rounded-xl bg-white border border-afrik-border text-sm font-medium focus:outline-none focus:ring-2 focus:ring-afrik-green"
        >
          <option value="Toutes">Toutes</option>
          <option value="Automatique">Automatique</option>
          <option value="Manuelle">Manuelle</option>
        </select>
      </div>

      <div>
        <label className="block text-[11px] font-bold uppercase tracking-wider text-afrik-muted mb-1.5">
          Carburant
        </label>
        <select
          value={selectedFuel}
          onChange={(e) => onFuelChange(e.target.value)}
          className="w-full px-3 py-2.5 rounded-xl bg-white border border-afrik-border text-sm font-medium focus:outline-none focus:ring-2 focus:ring-afrik-green"
        >
          <option value="Tous">Tous</option>
          <option value="Essence">Essence</option>
          <option value="Diesel">Diesel</option>
          <option value="Hybride">Hybride</option>
        </select>
      </div>

      <div>
        <label className="block text-[11px] font-bold uppercase tracking-wider text-afrik-muted mb-1.5">
          Statut
        </label>
        <select
          value={selectedStatus}
          onChange={(e) => onStatusChange(e.target.value)}
          className="w-full px-3 py-2.5 rounded-xl bg-white border border-afrik-border text-sm font-medium focus:outline-none focus:ring-2 focus:ring-afrik-green"
        >
          <option value="Tous">Tous les statuts</option>
          <option value="Dédouané">Dédouané</option>
          <option value="Disponible">Disponible</option>
          <option value="En transit">En transit</option>
          <option value="Sur commande">Sur commande</option>
          <option value="Réservé">Réservé</option>
          <option value="Vendu">Vendu</option>
        </select>
      </div>

      <div className="col-span-2 md:col-span-1">
        <label className="block text-[11px] font-bold uppercase tracking-wider text-afrik-muted mb-1.5">
          Budget max (FCFA)
        </label>
        <select
          value={maxBudget}
          onChange={(e) => onMaxBudgetChange(e.target.value)}
          className="w-full px-3 py-2.5 rounded-xl bg-white border border-afrik-border text-sm font-medium tabular-nums focus:outline-none focus:ring-2 focus:ring-afrik-green"
        >
          {BUDGET_OPTIONS.map((opt) => (
            <option key={opt.label} value={opt.value}>
              {opt.value ? opt.label : 'Tous les budgets'}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
}
