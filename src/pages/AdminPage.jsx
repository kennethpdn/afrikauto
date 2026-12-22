import React, { useState, useMemo } from 'react';
import {
  Settings,
  Plus,
  Car,
  CheckCircle2,
  TrendingUp,
  MessageCircle,
  Pencil,
  Trash2,
  Lock,
  LogOut
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { VEHICLE_STATUSES } from '../config/theme';
import { formatFCFA, getStatusBadgeStyle } from '../utils/format';
import VehicleFormModal from '../components/VehicleFormModal';
import VehicleImage from '../components/VehicleImage';

export default function AdminPage() {
  const {
    vehicles,
    whatsappNumber,
    saveWhatsappNumber,
    isAdminAuthenticated,
    isAuthChecking,
    loginAdmin,
    logoutAdmin,
    updateVehicleStatus,
    toggleVehicleForRent,
    deleteVehicle,
    saveVehicle
  } = useStore();

  const [passwordInput, setPasswordInput] = useState('');
  const [authError, setAuthError] = useState('');
  const [isSubmittingAuth, setIsSubmittingAuth] = useState(false);
  const [phoneInput, setPhoneInput] = useState(whatsappNumber);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingVehicle, setEditingVehicle] = useState(null);

  const stats = useMemo(() => {
    const total = vehicles.length;
    const available = vehicles.filter((v) => v.status === 'Disponible').length;
    const sold = vehicles.filter((v) => v.status === 'Vendu').length;
    const totalClicks = vehicles.reduce((acc, v) => acc + (v.whatsappClicks || 0), 0);
    return { total, available, sold, totalClicks };
  }, [vehicles]);

  const handleAuthSubmit = async (e) => {
    e.preventDefault();
    setAuthError('');
    setIsSubmittingAuth(true);
    const result = await loginAdmin(passwordInput);
    setIsSubmittingAuth(false);
    if (!result.ok) {
      setAuthError(result.error);
    } else {
      setPasswordInput('');
    }
  };

  if (isAuthChecking) {
    return (
      <main className="flex-1 bg-afrik-surface flex items-center justify-center px-4 py-16">
        <div className="text-sm font-semibold text-afrik-muted">
          Vérification de la session...
        </div>
      </main>
    );
  }

  if (!isAdminAuthenticated) {
    return (
      <main className="flex-1 bg-afrik-surface flex items-center justify-center px-4 py-16">
        <div className="bg-white w-full max-w-md rounded-3xl border border-afrik-border shadow-xl p-8">
          <div className="w-14 h-14 rounded-2xl bg-afrik-black text-afrik-green flex items-center justify-center mx-auto mb-5">
            <Lock className="w-7 h-7" />
          </div>
          <h1 className="font-display text-2xl font-black text-center text-afrik-black uppercase">
            Accès Administration
          </h1>
          <p className="text-sm text-afrik-muted text-center mt-2 mb-6">
            Connectez-vous pour gérer le catalogue AFRIK AUTO et les paramètres WhatsApp.
          </p>

          <form onSubmit={handleAuthSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-afrik-muted mb-1.5">
                Mot de passe administrateur
              </label>
              <input
                type="password"
                required
                autoFocus
                autoComplete="current-password"
                value={passwordInput}
                onChange={(e) => setPasswordInput(e.target.value)}
                placeholder="Entrez votre mot de passe"
                className="w-full px-4 py-3 rounded-xl bg-afrik-surface border border-afrik-border text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-afrik-green"
              />
            </div>

            {authError && (
              <p className="text-xs font-semibold text-afrik-accent">{authError}</p>
            )}

            <button
              type="submit"
              disabled={isSubmittingAuth}
              className="w-full py-3 rounded-xl bg-afrik-green hover:bg-afrik-green-hover disabled:opacity-60 text-white font-bold text-sm transition shadow-md"
            >
              {isSubmittingAuth ? 'Connexion...' : 'Se connecter'}
            </button>
          </form>
        </div>
      </main>
    );
  }

  return (
    <main className="flex-1 bg-afrik-surface py-8 sm:py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <div>
            <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-afrik-green mb-1">
              <Settings className="w-3.5 h-3.5" />
              <span>Espace de gestion AFRIK AUTO</span>
            </div>
            <h1 className="font-display text-2xl sm:text-3xl font-black italic uppercase tracking-tight text-afrik-black">
              Tableau de <span className="text-afrik-green">Bord</span>
            </h1>
          </div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => {
                setEditingVehicle(null);
                setIsFormOpen(true);
              }}
              className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-afrik-green hover:bg-afrik-green-hover text-white font-bold text-sm transition shadow-md"
            >
              <Plus className="w-5 h-5" />
              <span>Ajouter un véhicule</span>
            </button>
            <button
              type="button"
              onClick={logoutAdmin}
              title="Se déconnecter"
              className="inline-flex items-center gap-2 px-4 py-3 rounded-xl bg-white border border-afrik-border text-afrik-muted hover:text-afrik-accent text-sm font-semibold transition"
            >
              <LogOut className="w-4 h-4" />
              <span className="hidden sm:inline">Déconnexion</span>
            </button>
          </div>
        </div>

        {/* KPIs */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <div className="bg-white p-5 rounded-2xl border border-afrik-border shadow-sm">
            <div className="flex items-center justify-between text-afrik-muted text-xs font-semibold mb-2">
              <span>Véhicules en ligne</span>
              <Car className="w-4 h-4 text-afrik-black" />
            </div>
            <div className="text-3xl font-black text-afrik-black tabular-nums">{stats.total}</div>
          </div>
          <div className="bg-white p-5 rounded-2xl border border-afrik-border shadow-sm">
            <div className="flex items-center justify-between text-afrik-muted text-xs font-semibold mb-2">
              <span>Disponibles</span>
              <CheckCircle2 className="w-4 h-4 text-afrik-green" />
            </div>
            <div className="text-3xl font-black text-afrik-green tabular-nums">
              {stats.available}
            </div>
          </div>
          <div className="bg-white p-5 rounded-2xl border border-afrik-border shadow-sm">
            <div className="flex items-center justify-between text-afrik-muted text-xs font-semibold mb-2">
              <span>Vendus</span>
              <TrendingUp className="w-4 h-4 text-afrik-accent" />
            </div>
            <div className="text-3xl font-black text-afrik-accent tabular-nums">{stats.sold}</div>
          </div>
          <div className="bg-afrik-black text-white p-5 rounded-2xl shadow-sm">
            <div className="flex items-center justify-between text-gray-300 text-xs font-semibold mb-2">
              <span>Clics WhatsApp</span>
              <MessageCircle className="w-4 h-4 text-afrik-green" />
            </div>
            <div className="text-3xl font-black text-afrik-green tabular-nums">
              {stats.totalClicks}
            </div>
          </div>
        </div>

        {/* Paramètre Numéro WhatsApp */}
        <div className="bg-white p-5 rounded-2xl border border-afrik-border shadow-sm mb-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-sm font-bold text-afrik-black">Numéro WhatsApp de réception</h2>
            <p className="text-xs text-afrik-muted">
              Tous les boutons « Discuter sur WhatsApp » de la vitrine redirigeront vers ce numéro
              (par défaut : +229 66 52 50 70).
            </p>
          </div>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              saveWhatsappNumber(phoneInput);
            }}
            className="flex items-center gap-2"
          >
            <input
              type="text"
              value={phoneInput}
              onChange={(e) => setPhoneInput(e.target.value)}
              className="px-4 py-2.5 rounded-xl bg-afrik-surface border border-afrik-border text-sm font-bold tabular-nums focus:outline-none focus:ring-2 focus:ring-afrik-green w-48"
            />
            <button
              type="submit"
              className="px-4 py-2.5 rounded-xl bg-afrik-black text-white text-sm font-semibold hover:bg-neutral-800 transition"
            >
              Enregistrer
            </button>
          </form>
        </div>

        {/* Tableau CRUD des véhicules */}
        <div className="bg-white rounded-2xl border border-afrik-border shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-afrik-surface border-b border-afrik-border text-[11px] font-bold uppercase tracking-wider text-afrik-muted">
                  <th className="py-3.5 px-4">Véhicule</th>
                  <th className="py-3.5 px-4">Prix (FCFA)</th>
                  <th className="py-3.5 px-4">Statut (1 clic)</th>
                  <th className="py-3.5 px-4 text-center">Location (1 clic)</th>
                  <th className="py-3.5 px-4 text-center">Clics WA</th>
                  <th className="py-3.5 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-afrik-border text-sm">
                {vehicles.map((v) => (
                  <tr key={v.id} className="hover:bg-afrik-surface/60 transition">
                    <td className="py-3.5 px-4">
                      <div className="flex items-center gap-3">
                        <div className="w-16 h-11 rounded-lg overflow-hidden border border-afrik-border shrink-0 bg-afrik-surface">
                          <VehicleImage
                            src={v.image}
                            alt={v.title}
                            compact
                            iconSize="w-5 h-5"
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div>
                          <div className="font-bold text-afrik-black">{v.title}</div>
                          <div className="text-xs text-afrik-muted tabular-nums">
                            {v.refCode} • {v.year} • {v.transmission}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="py-3.5 px-4 font-display font-bold text-afrik-black tabular-nums whitespace-nowrap">
                      {formatFCFA(v.price)}
                    </td>
                    <td className="py-3.5 px-4">
                      <select
                        value={v.status}
                        onChange={(e) => updateVehicleStatus(v.id, e.target.value)}
                        className={`text-xs font-bold px-3 py-1.5 rounded-full cursor-pointer focus:outline-none ${getStatusBadgeStyle(
                          v.status
                        )}`}
                      >
                        {VEHICLE_STATUSES.map((s) => (
                          <option key={s} value={s} className="bg-white text-black">
                            {s}
                          </option>
                        ))}
                      </select>
                    </td>
                    <td className="py-3.5 px-4 text-center">
                      <button
                        type="button"
                        onClick={() => toggleVehicleForRent(v.id)}
                        className={`text-xs font-bold px-3 py-1.5 rounded-full transition ${
                          v.is_for_rent
                            ? 'bg-afrik-green/15 text-afrik-green-hover border border-afrik-green/30'
                            : 'bg-afrik-surface text-afrik-muted border border-afrik-border'
                        }`}
                      >
                        {v.is_for_rent ? 'Oui' : 'Non'}
                      </button>
                    </td>
                    <td className="py-3.5 px-4 text-center">
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-afrik-green/15 text-afrik-green-hover font-bold text-xs tabular-nums">
                        <MessageCircle className="w-3.5 h-3.5" />
                        {v.whatsappClicks}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 text-right whitespace-nowrap">
                      <div className="inline-flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => {
                            setEditingVehicle(v);
                            setIsFormOpen(true);
                          }}
                          title="Modifier"
                          className="p-2 rounded-lg text-afrik-muted hover:text-afrik-black hover:bg-gray-200 transition"
                        >
                          <Pencil className="w-4 h-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => deleteVehicle(v.id, v.refCode)}
                          title="Supprimer"
                          className="p-2 rounded-lg text-afrik-accent hover:bg-red-50 transition"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {isFormOpen && (
        <VehicleFormModal
          initialData={editingVehicle}
          onClose={() => {
            setIsFormOpen(false);
            setEditingVehicle(null);
          }}
          onSave={(formData) => {
            saveVehicle(formData, editingVehicle);
            setIsFormOpen(false);
            setEditingVehicle(null);
          }}
        />
      )}
    </main>
  );
}
