import React, { useState, useEffect, useMemo } from 'react';
import { MessageCircle, KeyRound, MapPin, Calendar, UserCheck } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { buildRentalWhatsAppUrl } from '../utils/format';

const CATEGORIES = ['Berline', 'SUV / 4x4', 'Pick-up', 'Van / Minibus'];
const DEPARTURES = ['Cotonou', 'Abomey-Calavi', 'Ouidah', 'Porto-Novo', 'Autre'];

function getTodayIso() {
  const now = new Date();
  const offset = now.getTimezoneOffset() * 60000;
  return new Date(now.getTime() - offset).toISOString().slice(0, 10);
}

export default function RentalSection({ selectedRentVehicle }) {
  const { vehicles, whatsappNumber, showToast } = useStore();

  const rentableVehicles = useMemo(
    () => vehicles.filter((v) => v.is_for_rent),
    [vehicles]
  );

  const [vehicleOrCategory, setVehicleOrCategory] = useState('SUV / 4x4');
  const [departure, setDeparture] = useState('Cotonou');
  const [customDeparture, setCustomDeparture] = useState('');
  const [destination, setDestination] = useState('');
  const [startDate, setStartDate] = useState(getTodayIso);
  const [days, setDays] = useState(1);
  const [driverOption, setDriverOption] = useState('Avec chauffeur');
  const [clientName, setClientName] = useState('');
  const [notes, setNotes] = useState('');

  useEffect(() => {
    if (selectedRentVehicle) {
      setVehicleOrCategory(
        `${selectedRentVehicle.title} (${selectedRentVehicle.refCode})`
      );
    }
  }, [selectedRentVehicle]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const finalDeparture =
      departure === 'Autre' ? customDeparture.trim() || 'Autre' : departure;

    const url = buildRentalWhatsAppUrl(whatsappNumber, {
      vehicleOrCategory,
      departure: finalDeparture,
      destination: destination.trim(),
      startDate,
      days: Number(days) || 1,
      driverOption,
      clientName,
      notes
    });

    window.open(url, '_blank', 'noopener,noreferrer');
    showToast('Demande de devis location ouverte sur WhatsApp');
  };

  return (
    <section
      id="location"
      className="bg-afrik-surface border-t border-afrik-border py-14 sm:py-16"
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* En-tête */}
        <div className="text-center max-w-2xl mx-auto mb-8 sm:mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-afrik-green/15 text-afrik-green text-xs font-bold uppercase tracking-wider mb-3">
            <KeyRound className="w-3.5 h-3.5" />
            <span>LOCATION AVEC OU SANS CHAUFFEUR</span>
          </div>
          <h2 className="font-display text-2xl sm:text-4xl font-black italic uppercase tracking-tight text-afrik-black">
            LOUEZ VOTRE VÉHICULE <span className="text-afrik-green">À LA JOURNÉE</span>
          </h2>
          <p className="text-sm sm:text-base text-afrik-muted mt-3 leading-relaxed">
            Indiquez votre trajet et vos dates : notre équipe vous envoie rapidement le tarif exact
            sur WhatsApp selon votre itinéraire au Bénin.
          </p>
        </div>

        {/* Formulaire de devis sur mesure */}
        <form
          onSubmit={handleSubmit}
          className="bg-white border border-afrik-border rounded-2xl p-6 md:p-8 shadow-sm space-y-5"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Catégorie ou modèle souhaité */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-afrik-muted mb-1.5">
                Catégorie ou modèle souhaité
              </label>
              <select
                value={vehicleOrCategory}
                onChange={(e) => setVehicleOrCategory(e.target.value)}
                className="w-full px-4 py-3 rounded-xl bg-afrik-surface border border-afrik-border text-sm font-medium text-afrik-black focus:outline-none focus:ring-2 focus:ring-afrik-green"
              >
                <optgroup label="Catégories">
                  {CATEGORIES.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </optgroup>
                {rentableVehicles.length > 0 && (
                  <optgroup label="Modèles disponibles en location">
                    {rentableVehicles.map((v) => {
                      const label = `${v.title} (${v.refCode})`;
                      return (
                        <option key={v.id} value={label}>
                          {label}
                        </option>
                      );
                    })}
                  </optgroup>
                )}
              </select>
            </div>

            {/* Lieu de départ */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-afrik-muted mb-1.5">
                Lieu de départ
              </label>
              <div className="relative">
                <MapPin className="w-4 h-4 text-afrik-green absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <select
                  value={departure}
                  onChange={(e) => setDeparture(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 rounded-xl bg-afrik-surface border border-afrik-border text-sm font-medium text-afrik-black focus:outline-none focus:ring-2 focus:ring-afrik-green"
                >
                  {DEPARTURES.map((city) => (
                    <option key={city} value={city}>
                      {city}
                    </option>
                  ))}
                </select>
              </div>
              {departure === 'Autre' && (
                <input
                  type="text"
                  required
                  maxLength={80}
                  value={customDeparture}
                  onChange={(e) => setCustomDeparture(e.target.value)}
                  placeholder="Précisez la ville ou le quartier de départ"
                  className="mt-2 w-full px-4 py-2.5 rounded-xl bg-afrik-surface border border-afrik-border text-sm focus:outline-none focus:ring-2 focus:ring-afrik-green"
                />
              )}
            </div>

            {/* Trajet / Destination(s) */}
            <div className="sm:col-span-2">
              <label className="block text-xs font-bold uppercase tracking-wider text-afrik-muted mb-1.5">
                Trajet / Destination(s)
              </label>
              <input
                type="text"
                required
                maxLength={140}
                value={destination}
                onChange={(e) => setDestination(e.target.value)}
                placeholder="ex. Cotonou – Ouidah – Grand-Popo"
                className="w-full px-4 py-3 rounded-xl bg-afrik-surface border border-afrik-border text-sm font-medium text-afrik-black focus:outline-none focus:ring-2 focus:ring-afrik-green"
              />
            </div>

            {/* Date de prise en charge */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-afrik-muted mb-1.5">
                Date de prise en charge
              </label>
              <div className="relative">
                <Calendar className="w-4 h-4 text-afrik-muted absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="date"
                  required
                  min={getTodayIso()}
                  value={startDate}
                  onChange={(e) => setStartDate(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 rounded-xl bg-afrik-surface border border-afrik-border text-sm font-medium tabular-nums text-afrik-black focus:outline-none focus:ring-2 focus:ring-afrik-green"
                />
              </div>
            </div>

            {/* Nombre de jours */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-afrik-muted mb-1.5">
                Nombre de jours
              </label>
              <input
                type="number"
                required
                min={1}
                max={90}
                value={days}
                onChange={(e) => setDays(e.target.value)}
                className="w-full px-4 py-3 rounded-xl bg-afrik-surface border border-afrik-border text-sm font-bold tabular-nums text-afrik-black focus:outline-none focus:ring-2 focus:ring-afrik-green"
              />
            </div>

            {/* Option chauffeur (toggle) */}
            <div className="sm:col-span-2">
              <label className="block text-xs font-bold uppercase tracking-wider text-afrik-muted mb-1.5">
                Option chauffeur
              </label>
              <div className="grid grid-cols-2 gap-3">
                {['Avec chauffeur', 'Sans chauffeur'].map((opt) => {
                  const active = driverOption === opt;
                  return (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => setDriverOption(opt)}
                      className={`py-3 px-4 rounded-xl border text-sm font-bold transition flex items-center justify-center gap-2 ${
                        active
                          ? 'bg-afrik-black text-white border-afrik-black shadow-sm'
                          : 'bg-afrik-surface text-afrik-muted border-afrik-border hover:border-afrik-black/40'
                      }`}
                    >
                      <UserCheck
                        className={`w-4 h-4 ${active ? 'text-afrik-green' : 'text-afrik-muted'}`}
                      />
                      <span>{opt}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Nom du client (optionnel) */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-afrik-muted mb-1.5">
                Nom du client <span className="font-normal normal-case">(optionnel)</span>
              </label>
              <input
                type="text"
                maxLength={80}
                value={clientName}
                onChange={(e) => setClientName(e.target.value)}
                placeholder="Votre nom ou entreprise"
                className="w-full px-4 py-3 rounded-xl bg-afrik-surface border border-afrik-border text-sm font-medium text-afrik-black focus:outline-none focus:ring-2 focus:ring-afrik-green"
              />
            </div>

            {/* Remarques (optionnel) */}
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-afrik-muted mb-1.5">
                Remarques <span className="font-normal normal-case">(optionnel)</span>
              </label>
              <input
                type="text"
                maxLength={160}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="ex. mariage, déplacement pro, transfert aéroport"
                className="w-full px-4 py-3 rounded-xl bg-afrik-surface border border-afrik-border text-sm font-medium text-afrik-black focus:outline-none focus:ring-2 focus:ring-afrik-green"
              />
            </div>
          </div>

          <button
            type="submit"
            className="bg-[#1FB914] hover:bg-[#17910F] text-white font-semibold rounded-xl py-3.5 w-full transition flex items-center justify-center gap-2.5 shadow-lg shadow-[#1FB914]/20"
          >
            <MessageCircle className="w-5 h-5" />
            <span>Demander mon tarif sur WhatsApp</span>
          </button>
        </form>
      </div>
    </section>
  );
}
