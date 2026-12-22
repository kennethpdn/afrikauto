import React, { useState, useMemo, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  Search,
  ShieldCheck,
  CheckCircle2,
  MessageCircle,
  Car
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { BUDGET_OPTIONS } from '../config/theme';
import VehicleFilters from '../components/VehicleFilters';
import VehicleCard from '../components/VehicleCard';
import VehicleModal from '../components/VehicleModal';
import StatusCards from '../components/StatusCards';
import DeliveredSection from '../components/DeliveredSection';
import ProcessSteps from '../components/ProcessSteps';
import RentalSection from '../components/RentalSection';
import FaqSection from '../components/FaqSection';
import FinalCtaBanner from '../components/FinalCtaBanner';

export default function HomePage() {
  const { vehicles, handleWhatsAppRedirect } = useStore();
  const [searchParams, setSearchParams] = useSearchParams();

  const [searchQuery, setSearchQuery] = useState('');
  const [maxBudget, setMaxBudget] = useState('');
  const [selectedBrand, setSelectedBrand] = useState('Toutes');
  const [selectedTransmission, setSelectedTransmission] = useState('Toutes');
  const [selectedFuel, setSelectedFuel] = useState('Tous');
  const [selectedStatus, setSelectedStatus] = useState('Tous');
  const [selectedVehicleId, setSelectedVehicleId] = useState(null);
  const [selectedRentVehicle, setSelectedRentVehicle] = useState(null);

  useEffect(() => {
    const carId = searchParams.get('car');
    if (carId && vehicles.some((v) => v.id === carId)) {
      setSelectedVehicleId(carId);
      setSearchParams({}, { replace: true });
    }
  }, [searchParams, vehicles, setSearchParams]);

  const brands = useMemo(() => {
    const unique = Array.from(new Set(vehicles.map((v) => v.brand)));
    return ['Toutes', ...unique.sort()];
  }, [vehicles]);

  const filteredVehicles = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    return vehicles.filter((v) => {
      const matchesSearch =
        !q ||
        v.title.toLowerCase().includes(q) ||
        v.brand.toLowerCase().includes(q) ||
        v.model.toLowerCase().includes(q) ||
        v.refCode.toLowerCase().includes(q);
      const matchesBudget = !maxBudget || v.price <= Number(maxBudget);
      const matchesBrand = selectedBrand === 'Toutes' || v.brand === selectedBrand;
      const matchesTrans =
        selectedTransmission === 'Toutes' || v.transmission === selectedTransmission;
      const matchesFuel = selectedFuel === 'Tous' || v.fuel === selectedFuel;
      const matchesStatus =
        selectedStatus === 'Tous' ||
        v.status === selectedStatus ||
        (selectedStatus === 'Dédouané' &&
          v.customsStatus.toLowerCase().includes('dédouané'));
      return (
        matchesSearch &&
        matchesBudget &&
        matchesBrand &&
        matchesTrans &&
        matchesFuel &&
        matchesStatus
      );
    });
  }, [
    vehicles,
    searchQuery,
    maxBudget,
    selectedBrand,
    selectedTransmission,
    selectedFuel,
    selectedStatus
  ]);

  const selectedVehicle = useMemo(
    () => vehicles.find((v) => v.id === selectedVehicleId) || null,
    [vehicles, selectedVehicleId]
  );

  const hasActiveFilters =
    searchQuery ||
    maxBudget ||
    selectedBrand !== 'Toutes' ||
    selectedTransmission !== 'Toutes' ||
    selectedFuel !== 'Tous' ||
    selectedStatus !== 'Tous';

  const resetFilters = () => {
    setSearchQuery('');
    setMaxBudget('');
    setSelectedBrand('Toutes');
    setSelectedTransmission('Toutes');
    setSelectedFuel('Tous');
    setSelectedStatus('Tous');
  };

  const handleStatusCardSelect = (status) => {
    setSelectedStatus((prev) => (prev === status ? 'Tous' : status));
    document.getElementById('catalogue')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleRentVehicle = (vehicle) => {
    setSelectedRentVehicle(vehicle);
    document.getElementById('location')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <main className="flex-1">
      {/* HERO SECTION */}
      <section id="accueil" className="relative bg-afrik-black text-white overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1600&q=80"
            alt="AFRIK AUTO Showroom"
            className="w-full h-full object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-afrik-black via-afrik-black/85 to-transparent" />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 lg:py-24">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-afrik-green/15 border border-afrik-green/40 text-afrik-green text-xs font-bold uppercase tracking-wider mb-5">
              <ShieldCheck className="w-4 h-4" />
              Leader des ventes automobiles au Bénin
            </div>

            <h1 className="font-display text-3xl sm:text-5xl lg:text-6xl font-black italic uppercase tracking-tight leading-[1.08] mb-4">
              Votre prochaine voiture au <span className="text-afrik-green">Bénin</span>,
              garantie &amp; dédouanée.
            </h1>
            <p className="text-gray-300 text-base sm:text-lg mb-8 leading-relaxed">
              Découvrez des véhicules neufs, d&apos;occasion et utilitaires rigoureusement
              contrôlés à Cotonou et Calavi. Discutez directement avec un conseiller sur WhatsApp.
            </p>
          </div>

          <div className="bg-white text-afrik-black p-3 sm:p-4 rounded-2xl shadow-2xl max-w-4xl border border-afrik-border">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                document.getElementById('catalogue')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="grid grid-cols-1 sm:grid-cols-12 gap-3"
            >
              <div className="sm:col-span-6 relative">
                <Search className="w-5 h-5 text-afrik-muted absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Marque, modèle ou réf (ex: Toyota RAV4, #CAR-001)"
                  className="w-full pl-11 pr-4 py-3 rounded-xl bg-afrik-surface border border-afrik-border text-sm font-medium focus:outline-none focus:ring-2 focus:ring-afrik-green"
                />
              </div>
              <div className="sm:col-span-3 relative">
                <select
                  value={maxBudget}
                  onChange={(e) => setMaxBudget(e.target.value)}
                  className="w-full px-3.5 py-3 rounded-xl bg-afrik-surface border border-afrik-border text-sm font-medium tabular-nums focus:outline-none focus:ring-2 focus:ring-afrik-green"
                >
                  {BUDGET_OPTIONS.map((opt) => (
                    <option key={opt.label} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </div>
              <div className="sm:col-span-3">
                <button
                  type="submit"
                  className="w-full h-full min-h-[46px] bg-afrik-green hover:bg-afrik-green-hover text-white font-bold text-sm rounded-xl transition flex items-center justify-center gap-2 shadow-md shadow-afrik-green/20"
                >
                  <Search className="w-4 h-4" />
                  <span>Rechercher</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>

      {/* 3 CARTES DE STATUT (FILTRE EN 1 CLIC) */}
      <StatusCards
        vehicles={vehicles}
        activeStatus={selectedStatus}
        onSelectStatus={handleStatusCardSelect}
      />

      {/* CATALOGUE & FILTRES */}
      <section id="catalogue" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <h2 className="font-display text-2xl sm:text-3xl font-black italic uppercase tracking-tight text-afrik-black">
              Notre <span className="text-afrik-green">Catalogue</span>
            </h2>
            <p className="text-afrik-muted text-sm sm:text-base mt-1 tabular-nums">
              {filteredVehicles.length} véhicule{filteredVehicles.length > 1 ? 's' : ''}{' '}
              correspondant à votre recherche
            </p>
          </div>

          {hasActiveFilters && (
            <button
              type="button"
              onClick={resetFilters}
              className="text-sm font-semibold text-afrik-accent hover:underline self-start md:self-auto"
            >
              Réinitialiser les filtres
            </button>
          )}
        </div>

        <VehicleFilters
          brands={brands}
          selectedBrand={selectedBrand}
          onBrandChange={setSelectedBrand}
          selectedTransmission={selectedTransmission}
          onTransmissionChange={setSelectedTransmission}
          selectedFuel={selectedFuel}
          onFuelChange={setSelectedFuel}
          selectedStatus={selectedStatus}
          onStatusChange={setSelectedStatus}
          maxBudget={maxBudget}
          onMaxBudgetChange={setMaxBudget}
        />

        {filteredVehicles.length === 0 ? (
          <div className="text-center py-16 bg-afrik-surface rounded-2xl border border-afrik-border">
            <Car className="w-12 h-12 text-afrik-muted mx-auto mb-3 opacity-60" />
            <h3 className="text-lg font-bold text-afrik-black">Aucun véhicule trouvé</h3>
            <p className="text-sm text-afrik-muted mt-1">
              Essayez d&apos;élargir vos critères de recherche ou de budget.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredVehicles.map((vehicle) => (
              <VehicleCard
                key={vehicle.id}
                vehicle={vehicle}
                onSelect={(v) => setSelectedVehicleId(v.id)}
                onWhatsApp={handleWhatsAppRedirect}
                onRent={handleRentVehicle}
              />
            ))}
          </div>
        )}
      </section>

      {/* SECTION DÉJÀ LIVRÉES CES DERNIÈRES SEMAINES */}
      <DeliveredSection
        vehicles={vehicles}
        onSelectVehicle={(v) => setSelectedVehicleId(v.id)}
      />

      {/* SECTION COMMENT ÇA SE PASSE ? */}
      <ProcessSteps />

      {/* SECTION LOCATION JOURNALIÈRE */}
      <RentalSection selectedRentVehicle={selectedRentVehicle} />

      {/* SECTION À PROPOS / RÉASSURANCE */}
      <section id="apropos" className="bg-afrik-surface border-y border-afrik-border py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white p-6 rounded-2xl border border-afrik-border shadow-sm">
              <div className="w-12 h-12 rounded-xl bg-afrik-green/15 flex items-center justify-center mb-4">
                <ShieldCheck className="w-6 h-6 text-afrik-green" />
              </div>
              <h3 className="font-display text-lg font-bold text-afrik-black mb-2">
                Dédouanement Garanti
              </h3>
              <p className="text-sm text-afrik-muted leading-relaxed">
                Tous nos véhicules disposent de documents officiels vérifiables au Port de Cotonou
                pour une immatriculation rapide et sans tracas.
              </p>
            </div>
            <div className="bg-white p-6 rounded-2xl border border-afrik-border shadow-sm">
              <div className="w-12 h-12 rounded-xl bg-afrik-green/15 flex items-center justify-center mb-4">
                <CheckCircle2 className="w-6 h-6 text-afrik-green" />
              </div>
              <h3 className="font-display text-lg font-bold text-afrik-black mb-2">
                Contrôle Mécanique
              </h3>
              <p className="text-sm text-afrik-muted leading-relaxed">
                Moteur, boîte de vitesse, climatisation et carrosserie sont inspectés par nos
                techniciens avant la mise en ligne dans le catalogue.
              </p>
            </div>
            <div className="bg-white p-6 rounded-2xl border border-afrik-border shadow-sm">
              <div className="w-12 h-12 rounded-xl bg-afrik-green/15 flex items-center justify-center mb-4">
                <MessageCircle className="w-6 h-6 text-afrik-green" />
              </div>
              <h3 className="font-display text-lg font-bold text-afrik-black mb-2">
                Achat Rapide WhatsApp
              </h3>
              <p className="text-sm text-afrik-muted leading-relaxed">
                Posez vos questions, demandez une vidéo en direct ou planifiez un essai routier à
                Cotonou &amp; Abomey-Calavi en un seul clic.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ EN ACCORDÉON */}
      <FaqSection />

      {/* BANDEAU SOMBRE FINAL */}
      <FinalCtaBanner />

      <VehicleModal
        vehicle={selectedVehicle}
        onClose={() => setSelectedVehicleId(null)}
        onWhatsApp={handleWhatsAppRedirect}
        onRent={handleRentVehicle}
      />
    </main>
  );
}
