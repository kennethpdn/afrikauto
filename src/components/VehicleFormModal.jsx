import React, { useState } from 'react';
import { X } from 'lucide-react';
import { VEHICLE_STATUSES } from '../config/theme';
import { sanitizeImageUrl } from '../utils/format';

export default function VehicleFormModal({ initialData, onClose, onSave }) {
  const [urlError, setUrlError] = useState('');
  const [form, setForm] = useState({
    title: initialData?.title || '',
    brand: initialData?.brand || 'Toyota',
    model: initialData?.model || '',
    year: initialData?.year || 2020,
    price: initialData?.price || 10000000,
    mileage: initialData?.mileage || 40000,
    transmission: initialData?.transmission || 'Automatique',
    fuel: initialData?.fuel || 'Essence',
    customsStatus: initialData?.customsStatus || 'Dédouané Bénin',
    status: initialData?.status || 'Disponible',
    is_for_rent: Boolean(initialData?.is_for_rent),
    location: initialData?.location || 'Cotonou – Akpakpa',
    color: initialData?.color || 'Gris',
    power: initialData?.power || '10 CV',
    image:
      initialData?.image ||
      'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&w=1000&q=80',
    description: initialData?.description || ''
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    const safeImage = sanitizeImageUrl(form.image);
    if (!safeImage) {
      setUrlError("L'URL de l'image doit commencer par https:// ou /.");
      return;
    }
    setUrlError('');
    onSave({
      ...form,
      image: safeImage,
      year: Number(form.year),
      price: Number(form.price),
      mileage: Number(form.mileage)
    });
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className="bg-white w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-3xl shadow-2xl p-6 sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between mb-6">
          <h2 className="font-display text-xl font-black text-afrik-black uppercase">
            {initialData ? `Modifier ${initialData.refCode}` : 'Ajouter un véhicule'}
          </h2>
          <button
            type="button"
            aria-label="Fermer"
            onClick={onClose}
            className="p-2 rounded-full hover:bg-afrik-surface transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="sm:col-span-2">
              <label className="block text-xs font-bold text-afrik-muted mb-1">
                Titre de l&apos;annonce
              </label>
              <input
                required
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
                placeholder="ex: Toyota Prado TXL 2020"
                className="w-full px-3.5 py-2.5 rounded-xl bg-afrik-surface border border-afrik-border text-sm focus:outline-none focus:ring-2 focus:ring-afrik-green"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-afrik-muted mb-1">Marque</label>
              <input
                required
                value={form.brand}
                onChange={(e) => setForm({ ...form, brand: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl bg-afrik-surface border border-afrik-border text-sm focus:outline-none focus:ring-2 focus:ring-afrik-green"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-afrik-muted mb-1">Modèle</label>
              <input
                required
                value={form.model}
                onChange={(e) => setForm({ ...form, model: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl bg-afrik-surface border border-afrik-border text-sm focus:outline-none focus:ring-2 focus:ring-afrik-green"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-afrik-muted mb-1">Prix (FCFA)</label>
              <input
                required
                type="number"
                min={100000}
                max={500000000}
                value={form.price}
                onChange={(e) => setForm({ ...form, price: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl bg-afrik-surface border border-afrik-border text-sm font-bold tabular-nums focus:outline-none focus:ring-2 focus:ring-afrik-green"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-afrik-muted mb-1">Année</label>
              <input
                required
                type="number"
                min={1990}
                max={2030}
                value={form.year}
                onChange={(e) => setForm({ ...form, year: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl bg-afrik-surface border border-afrik-border text-sm tabular-nums focus:outline-none focus:ring-2 focus:ring-afrik-green"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-afrik-muted mb-1">
                Kilométrage (km)
              </label>
              <input
                required
                type="number"
                min={0}
                max={1000000}
                value={form.mileage}
                onChange={(e) => setForm({ ...form, mileage: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl bg-afrik-surface border border-afrik-border text-sm tabular-nums focus:outline-none focus:ring-2 focus:ring-afrik-green"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-afrik-muted mb-1">
                Boîte de vitesse
              </label>
              <select
                value={form.transmission}
                onChange={(e) => setForm({ ...form, transmission: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl bg-afrik-surface border border-afrik-border text-sm focus:outline-none focus:ring-2 focus:ring-afrik-green"
              >
                <option value="Automatique">Automatique</option>
                <option value="Manuelle">Manuelle</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-afrik-muted mb-1">Carburant</label>
              <select
                value={form.fuel}
                onChange={(e) => setForm({ ...form, fuel: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl bg-afrik-surface border border-afrik-border text-sm focus:outline-none focus:ring-2 focus:ring-afrik-green"
              >
                <option value="Essence">Essence</option>
                <option value="Diesel">Diesel</option>
                <option value="Hybride">Hybride</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-afrik-muted mb-1">Statut douane</label>
              <input
                value={form.customsStatus}
                onChange={(e) => setForm({ ...form, customsStatus: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl bg-afrik-surface border border-afrik-border text-sm focus:outline-none focus:ring-2 focus:ring-afrik-green"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-afrik-muted mb-1">
                Statut de vente
              </label>
              <select
                value={form.status}
                onChange={(e) => setForm({ ...form, status: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl bg-afrik-surface border border-afrik-border text-sm focus:outline-none focus:ring-2 focus:ring-afrik-green"
              >
                {VEHICLE_STATUSES.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-bold text-afrik-muted mb-1">Localisation</label>
              <input
                value={form.location}
                onChange={(e) => setForm({ ...form, location: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl bg-afrik-surface border border-afrik-border text-sm focus:outline-none focus:ring-2 focus:ring-afrik-green"
              />
            </div>

            <div className="sm:col-span-2">
              <label className="block text-xs font-bold text-afrik-muted mb-1">
                URL de l&apos;image (https://)
              </label>
              <input
                required
                type="url"
                value={form.image}
                onChange={(e) => {
                  setUrlError('');
                  setForm({ ...form, image: e.target.value });
                }}
                className="w-full px-3.5 py-2.5 rounded-xl bg-afrik-surface border border-afrik-border text-sm focus:outline-none focus:ring-2 focus:ring-afrik-green"
              />
              {urlError && (
                <p className="mt-1 text-xs font-semibold text-afrik-accent">{urlError}</p>
              )}
            </div>

            <div className="sm:col-span-2">
              <label className="flex items-center gap-3 px-4 py-3 rounded-xl bg-afrik-surface border border-afrik-border cursor-pointer select-none">
                <input
                  type="checkbox"
                  checked={Boolean(form.is_for_rent)}
                  onChange={(e) => setForm({ ...form, is_for_rent: e.target.checked })}
                  className="w-4 h-4 accent-[#1FB914] rounded cursor-pointer"
                />
                <div>
                  <span className="text-sm font-bold text-afrik-black block">
                    Disponible en location
                  </span>
                  <span className="text-xs text-afrik-muted">
                    Affiche le bouton « Louer ce véhicule » sur la fiche et dans le sélecteur de
                    location journalière.
                  </span>
                </div>
              </label>
            </div>

            <div className="sm:col-span-2">
              <label className="block text-xs font-bold text-afrik-muted mb-1">Description</label>
              <textarea
                rows={3}
                value={form.description}
                onChange={(e) => setForm({ ...form, description: e.target.value })}
                className="w-full px-3.5 py-2.5 rounded-xl bg-afrik-surface border border-afrik-border text-sm focus:outline-none focus:ring-2 focus:ring-afrik-green"
              />
            </div>
          </div>

          <div className="flex items-center justify-end gap-3 pt-4 border-t border-afrik-border">
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2.5 rounded-xl border border-afrik-border text-sm font-semibold text-afrik-muted hover:bg-afrik-surface transition"
            >
              Annuler
            </button>
            <button
              type="submit"
              className="px-6 py-2.5 rounded-xl bg-afrik-green hover:bg-afrik-green-hover text-white text-sm font-bold transition shadow-sm"
            >
              {initialData ? 'Enregistrer les modifications' : 'Publier le véhicule'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
