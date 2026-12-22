import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { INITIAL_VEHICLES } from '../data/vehicles';
import { THEME } from '../config/theme';
import {
  buildWhatsAppUrl,
  sanitizeImageUrl,
  isValidWhatsAppPhone
} from '../utils/format';

const STORAGE_KEYS = {
  vehicles: 'afrik_auto_vehicles_v3',
  whatsapp: 'afrik_auto_whatsapp_v1'
};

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

  const [isAdminAuthenticated, setIsAdminAuthenticated] = useState(false);
  const [isAuthChecking, setIsAuthChecking] = useState(true);
  const [toast, setToast] = useState(null);

  useEffect(() => {
    let active = true;
    fetch('/api/admin/session', { credentials: 'include' })
      .then((res) => (res.ok ? res.json() : { authenticated: false }))
      .then((data) => {
        if (active) setIsAdminAuthenticated(Boolean(data?.authenticated));
      })
      .catch(() => {
        if (active) setIsAdminAuthenticated(false);
      })
      .finally(() => {
        if (active) setIsAuthChecking(false);
      });
    return () => {
      active = false;
    };
  }, []);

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
      const trimmed = String(newNumber || '').trim();
      if (!isValidWhatsAppPhone(trimmed)) {
        showToast('Numéro WhatsApp invalide (8 à 15 chiffres requis)');
        return false;
      }
      setWhatsappNumber(trimmed);
      try {
        localStorage.setItem(STORAGE_KEYS.whatsapp, trimmed);
      } catch {
        // Ignore storage errors
      }
      showToast('Numéro WhatsApp sauvegardé');
      return true;
    },
    [showToast]
  );

  const loginAdmin = useCallback(async (password) => {
    try {
      const res = await fetch('/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({ password })
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok && data?.authenticated) {
        setIsAdminAuthenticated(true);
        return { ok: true, error: '' };
      }
      return {
        ok: false,
        error: data?.error || 'Authentification refusée.'
      };
    } catch {
      return {
        ok: false,
        error: 'Service d’authentification indisponible.'
      };
    }
  }, []);

  const logoutAdmin = useCallback(async () => {
    try {
      await fetch('/api/admin/logout', {
        method: 'POST',
        credentials: 'include'
      });
    } catch {
      // Ignore network errors on logout
    } finally {
      setIsAdminAuthenticated(false);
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

  const toggleVehicleForRent = useCallback(
    (id) => {
      setVehicles((prev) =>
        prev.map((v) => {
          if (v.id !== id) return v;
          const next = !Boolean(v.is_for_rent);
          showToast(
            next
              ? `${v.refCode} activé pour la location`
              : `${v.refCode} retiré de la location`
          );
          return { ...v, is_for_rent: next };
        })
      );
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
      const sanitizedPayload = {
        ...formData,
        image: sanitizeImageUrl(formData.image)
      };

      if (editingVehicle) {
        setVehicles((prev) =>
          prev.map((v) =>
            v.id === editingVehicle.id ? { ...v, ...sanitizedPayload } : v
          )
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
            ...sanitizedPayload,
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
        isAuthChecking,
        loginAdmin,
        logoutAdmin,
        handleWhatsAppRedirect,
        updateVehicleStatus,
        toggleVehicleForRent,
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
