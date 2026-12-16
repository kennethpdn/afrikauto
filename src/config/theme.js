/**
 * Configuration du Design System AFRIK AUTO
 * Centralise les couleurs, polices et constantes de marque.
 */
export const THEME = {
  brandName: 'AFRIK AUTO',
  tagline: 'Leader des ventes automobiles au Bénin',
  colors: {
    green: '#1FB914',
    greenHover: '#17910F',
    black: '#050505',
    surface: '#F5F6F7',
    border: '#E5E7EB',
    muted: '#4B5563',
    accent: '#B91C1C'
  },
  fonts: {
    heading: "'Montserrat', system-ui, sans-serif",
    body: "'Inter', system-ui, sans-serif"
  },
  contact: {
    defaultWhatsapp: '+229 66 52 50 70',
    defaultWhatsappRaw: '22966525070',
    secondaryPhone: '+229 96 40 61 71',
    location: 'Cotonou & Abomey-Calavi, Bénin'
  }
};

export const VEHICLE_STATUSES = ['Disponible', 'Réservé', 'En transit', 'Vendu'];

export const BUDGET_OPTIONS = [
  { label: 'Budget max (FCFA)', value: '' },
  { label: '8 000 000 FCFA', value: '8000000' },
  { label: '12 000 000 FCFA', value: '12000000' },
  { label: '15 000 000 FCFA', value: '15000000' },
  { label: '20 000 000 FCFA', value: '20000000' },
  { label: '30 000 000 FCFA', value: '30000000' }
];
