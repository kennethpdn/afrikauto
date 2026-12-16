/**
 * Données initiales du catalogue AFRIK AUTO (6 véhicules populaires au Bénin).
 * Prêt à être remplacé par des requêtes Supabase (table `vehicles`).
 */
export const INITIAL_VEHICLES = [
  {
    id: '1',
    refCode: '#CAR-001',
    title: 'Toyota RAV4 Limited 2019',
    brand: 'Toyota',
    model: 'RAV4',
    year: 2019,
    price: 14500000,
    mileage: 42000,
    transmission: 'Automatique',
    fuel: 'Essence',
    customsStatus: 'Dédouané Bénin',
    status: 'Disponible',
    location: 'Cotonou – Akpakpa',
    color: 'Gris Métallisé',
    power: '11 CV',
    whatsappClicks: 18,
    image:
      'https://images.unsplash.com/photo-1581540222194-0def2dda95b8?auto=format&fit=crop&w=1000&q=80',
    description:
      'Magnifique Toyota RAV4 Limited 2019 venue des USA, entièrement dédouanée au port de Cotonou. Intérieur cuir impeccable, caméra de recul, toit ouvrant panoramique, climatisation glaciale. Prête à prendre la route.'
  },
  {
    id: '2',
    refCode: '#CAR-002',
    title: 'Toyota Corolla LE 2018',
    brand: 'Toyota',
    model: 'Corolla',
    year: 2018,
    price: 7800000,
    mileage: 58000,
    transmission: 'Automatique',
    fuel: 'Essence',
    customsStatus: 'Dédouané Bénin',
    status: 'Disponible',
    location: 'Cotonou – Cadjèhoun',
    color: 'Blanc Nacré',
    power: '9 CV',
    whatsappClicks: 24,
    image:
      'https://images.unsplash.com/photo-1623869675781-80aa31012a5a?auto=format&fit=crop&w=1000&q=80',
    description:
      'Berline ultra fiable et économique, idéale pour la ville de Cotonou comme pour les longs trajets. Entretien à jour, écran tactile, Bluetooth, faible consommation.'
  },
  {
    id: '3',
    refCode: '#CAR-003',
    title: 'Hyundai Tucson GLS 2020',
    brand: 'Hyundai',
    model: 'Tucson',
    year: 2020,
    price: 13200000,
    mileage: 35000,
    transmission: 'Automatique',
    fuel: 'Essence',
    customsStatus: 'Dédouané Bénin',
    status: 'Réservé',
    location: 'Abomey-Calavi – Arconville',
    color: 'Noir Obsidienne',
    power: '10 CV',
    whatsappClicks: 15,
    image:
      'https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?auto=format&fit=crop&w=1000&q=80',
    description:
      'SUV moderne et confortable avec démarrage sans clé, radars de recul, jantes alliage 18 pouces et système audio premium. Dossier douanier complet et vérifiable.'
  },
  {
    id: '4',
    refCode: '#CAR-004',
    title: 'Mercedes-Benz C300 4MATIC 2017',
    brand: 'Mercedes-Benz',
    model: 'C300',
    year: 2017,
    price: 16500000,
    mileage: 61000,
    transmission: 'Automatique',
    fuel: 'Essence',
    customsStatus: 'Dédouané Bénin',
    status: 'Disponible',
    location: 'Cotonou – Fidjrossè',
    color: 'Argent Iridium',
    power: '14 CV',
    whatsappClicks: 31,
    image:
      'https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&w=1000&q=80',
    description:
      'Élégance et puissance réunies. Intérieur cuir beige, pack AMG Line, feux LED intelligents, sièges chauffants et électriques. Véhicule de direction très soigné.'
  },
  {
    id: '5',
    refCode: '#CAR-005',
    title: 'Toyota Hilux Double Cabine 2021',
    brand: 'Toyota',
    model: 'Hilux',
    year: 2021,
    price: 22900000,
    mileage: 28000,
    transmission: 'Manuelle',
    fuel: 'Diesel',
    customsStatus: 'En transit',
    status: 'En transit',
    location: 'Port de Cotonou (Arrivage proche)',
    color: 'Blanc Pur',
    power: '12 CV',
    whatsappClicks: 12,
    image:
      'https://images.unsplash.com/photo-1559416523-140ddc3d238c?auto=format&fit=crop&w=1000&q=80',
    description:
      'Pick-up 4x4 robuste parfait pour les chantiers, les entreprises et le transport. Actuellement en transit vers le port de Cotonou, réservation possible dès maintenant.'
  },
  {
    id: '6',
    refCode: '#CAR-006',
    title: 'Kia Sportage GT-Line 2019',
    brand: 'Kia',
    model: 'Sportage',
    year: 2019,
    price: 11800000,
    mileage: 49000,
    transmission: 'Automatique',
    fuel: 'Hybride',
    customsStatus: 'Dédouané Bénin',
    status: 'Vendu',
    location: 'Cotonou – Haie Vive',
    color: 'Rouge Carrosserie',
    power: '10 CV',
    whatsappClicks: 42,
    image:
      'https://images.unsplash.com/photo-1606016159991-dfe4f2746ad5?auto=format&fit=crop&w=1000&q=80',
    description:
      'Superbe Kia Sportage finition GT-Line, économie de carburant remarquable grâce à sa motorisation hybride. Véhicule livré à un client satisfait à Cotonou.'
  }
];
