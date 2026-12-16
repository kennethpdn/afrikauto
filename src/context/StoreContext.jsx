import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { INITIAL_VEHICLES } from '../data/vehicles';
import { THEME } from '../config/theme';
import { buildWhatsAppUrl } from '../utils/format';

const STORAGE_KEYS = {
  vehicles: 'afrik_auto_vehicles_v1',
  whatsapp: 'afrik_auto_whatsapp_v1',
  adminSession: 'afrik_auto_admin_auth_v1'
};

// Code PIN par défaut pour l'authentification simple (prêt à être remplacé par Supabase Auth)
const DEFAULT_ADMIN_PIN = import.meta.env.VITE_ADMIN_PIN || 'AFRIK2026';

const StoreContext = createContext(null);

export function StoreProvider({ children }) {
  const [vehicles, setVehicles] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.vehicles);
      return saved ? JSON.parse(saved) : INITIAL_VEHICLES;
    } catch {
      return INITIAL_VEHICLES;
    }
  });

  const [whatsappNumber, setWhatsappNumber] = useState(() => {
    try {
      return localStorage.getItem(STORAGE_KEYS.whatsapp) || THEME.contact.defaultWhatsapp;
    } catch {
      return THEME.contact.defaultWhatsapp;
    }
  });

  const [isAdminAuthenticated, setIsAdminAuthenticated] = useState(() => {
    try {
      return sessionStorage.getItem(STORAGE_KEYS.adminSession) === 'true';
    } catch {
      return false;
    }
  });

  const [toast, setToast] = useState(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.vehicles, JSON.stringify(vehicles));
    } catch {
      // Ignore storage quota errors
    }
  }, [vehicles]);

  const showToast = useCallback((message) => {
    setToast(message);
  }, []);

  useEffect(() => {
    if (!toast) return undefined;
    const timer = setTimeout(() => setToast(null), 3200);
    return () => clearTimeout(timer);
  }, [toast]);

  const saveWhatsappNumber = useCallback(
    (newNumber) => {
      const trimmed = String(newNumber || '').trim() || THEME.contact.defaultWhatsapp;
      setWhatsappNumber(trimmed);
      try {
        localStorage.setItem(STORAGE_KEYS.whatsapp, trimmed);
      } catch {
        // Ignore storage errors
      }
      showToast('Numéro WhatsApp sauvegardé');
    },
    [showToast]
  );

  const loginAdmin = useCallback((pin) => {
    if (pin.trim() === DEFAULT_ADMIN_PIN) {
      setIsAdminAuthenticated(true);
      try {
        sessionStorage.setItem(STORAGE_KEYS.adminSession, 'true');
      } catch {
        // Ignore storage errors
      }
      return true;
    }
    return false;
  }, []);

  const logoutAdmin = useCallback(() => {
    setIsAdminAuthenticated(false);
    try {
      sessionStorage.removeItem(STORAGE_KEYS.adminSession);
    } catch {
      // Ignore storage errors
    }
  }, []);

  const handleWhatsAppRedirect = useCallback(
    (vehicle, event) => {
      if (event) event.stopPropagation();

      setVehicles((prev) =>
        prev.map((item) =>
          item.id === vehicle.id
            ? { ...item, whatsappClicks: (item.whatsappClicks || 0) + 1 }
            : item
        )
      );

      const url = buildWhatsAppUrl(whatsappNumber, vehicle);
      window.open(url, '_blank', 'noopener,noreferrer');
      showToast(`Redirection WhatsApp ouverte pour ${vehicle.refCode}`);
    },
    [whatsappNumber, showToast]
  );

  const updateVehicleStatus = useCallback(
    (id, newStatus) => {
      setVehicles((prev) =>
        prev.map((v) => (v.id === id ? { ...v, status: newStatus } : v))
      );
      showToast(`Statut mis à jour : ${newStatus}`);
    },
    [showToast]
  );

  const deleteVehicle = useCallback(
    (id, refCode) => {
      setVehicles((prev) => prev.filter((v) => v.id !== id));
      showToast(`Véhicule ${refCode} supprimé du catalogue`);
    },
    [showToast]
  );

  const saveVehicle = useCallback(
    (formData, editingVehicle) => {
      if (editingVehicle) {
        setVehicles((prev) =>
          prev.map((v) => (v.id === editingVehicle.id ? { ...v, ...formData } : v))
        );
        showToast(`Véhicule ${editingVehicle.refCode} modifié avec succès`);
      } else {
        setVehicles((prev) => {
          const maxNum = prev.reduce((max, item) => {
            const match = String(item.refCode || '').match(/#CAR-(\d+)/);
            const num = match ? parseInt(match[1], 10) : 0;
            return Math.max(max, num);
          }, prev.length);
          const nextNum = String(maxNum + 1).padStart(3, '0');
          const newVehicle = {
            ...formData,
            id: String(Date.now()),
            refCode: `#CAR-${nextNum}`,
            whatsappClicks: 0
          };
          showToast(`Nouveau véhicule ${newVehicle.refCode} ajouté`);
          return [newVehicle, ...prev];
        });
      }
    },
    [showToast]
  );

  return (
    <StoreContext.Provider
      value={{
        vehicles,
        whatsappNumber,
        saveWhatsappNumber,
        isAdminAuthenticated,
        loginAdmin,
        logoutAdmin,
        handleWhatsAppRedirect,
        updateVehicleStatus,
        deleteVehicle,
        saveVehicle,
        toast,
        showToast
      }}
    >
      {children}
    </StoreContext.Provider>
  );
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) {
    throw new Error('useStore must be used inside StoreProvider');
  }
  return ctx;
}
