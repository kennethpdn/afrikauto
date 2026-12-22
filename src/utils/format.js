/**
 * Formate un montant en FCFA avec séparateurs de milliers (ex: 14 500 000 FCFA).
 */
export function formatFCFA(amount) {
  return Number(amount || 0)
    .toLocaleString('fr-FR')
    .replace(/\u202f/g, ' ') + ' FCFA';
}

/**
 * Retourne les classes Tailwind du badge selon le statut du véhicule.
 */
export function getStatusBadgeStyle(status) {
  switch (status) {
    case 'Disponible':
      return 'bg-afrik-green text-white';
    case 'Réservé':
      return 'bg-amber-500 text-white';
    case 'En transit':
      return 'bg-afrik-black text-white';
    case 'Sur commande':
      return 'bg-neutral-800 text-white';
    case 'Vendu':
      return 'bg-afrik-accent text-white';
    default:
      return 'bg-gray-700 text-white';
  }
}

/**
 * Génère l'URL WhatsApp pré-remplie incluant la référence #CAR-XXX et le prix FCFA.
 */
export function buildWhatsAppUrl(phoneNumber, vehicle) {
  const cleanPhone = String(phoneNumber || '').replace(/[^0-9]/g, '');
  const message = `Bonjour AFRIK AUTO, je suis intéressé(e) par le véhicule : ${vehicle.title} (${vehicle.refCode}) affiché à ${formatFCFA(vehicle.price)}. Est-il toujours disponible ?`;
  return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(message)}`;
}

/**
 * Génère l'URL WhatsApp pré-remplie pour une demande personnalisée (modèle + budget).
 */
export function buildCustomInquiryWhatsAppUrl(phoneNumber, modelQuery, maxBudget) {
  const cleanPhone = String(phoneNumber || '').replace(/[^0-9]/g, '');
  const modelText = String(modelQuery || '').trim() || 'un véhicule';
  const budgetText = maxBudget
    ? ` avec un budget max de ${formatFCFA(maxBudget)}`
    : '';
  const message = `Bonjour AFRIK AUTO, je recherche ${modelText}${budgetText}. Pouvez-vous m'accompagner ?`;
  return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(message)}`;
}

/**
 * Génère l'URL WhatsApp pré-remplie pour une demande de devis de location journalière.
 */
export function buildRentalWhatsAppUrl(phoneNumber, rental) {
  const cleanPhone = String(phoneNumber || '').replace(/[^0-9]/g, '');
  const extraParts = [];
  if (rental.clientName?.trim()) extraParts.push(`Client : ${rental.clientName.trim()}`);
  if (rental.notes?.trim()) extraParts.push(rental.notes.trim());
  const extraInfo = extraParts.length > 0 ? extraParts.join(' — ') : 'Aucune';

  const message = [
    'Bonjour AFRIK AUTO, je souhaite un devis pour une location journalière :',
    `• Véhicule : ${rental.vehicleOrCategory}`,
    `• Départ : ${rental.departure}`,
    `• Trajet / Destination : ${rental.destination}`,
    `• Date de début : ${rental.startDate}`,
    `• Durée : ${rental.days} jour(s)`,
    `• Option : ${rental.driverOption}`,
    `• Infos complémentaires : ${extraInfo}`,
    '',
    "Pouvez-vous m'indiquer le montant total ? Merci."
  ].join('\n');

  return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(message)}`;
}

/**
 * Génère l'URL WhatsApp pré-remplie résumant le besoin client et les modèles proposés par l'assistant IA.
 */
export function buildAssistantWhatsAppUrl(phoneNumber, summary, proposedVehicles = []) {
  const cleanPhone = String(phoneNumber || '').replace(/[^0-9]/g, '');
  const modelsText =
    proposedVehicles.length > 0
      ? proposedVehicles
          .map((v) => `• ${v.title} (${v.refCode}) — ${formatFCFA(v.price)}`)
          .join('\n')
      : '• Recherche personnalisée selon mes critères';

  const message = [
    'Bonjour AFRIK AUTO, je valide ma sélection avec le Conseiller IA :',
    summary ? `Besoin : ${summary}` : null,
    'Modèle(s) retenu(s) :',
    modelsText,
    '',
    'Pouvez-vous me confirmer la disponibilité et les prochaines étapes ?'
  ]
    .filter((line) => line !== null)
    .join('\n');

  return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(message)}`;
}

/**
 * Vérifie et assainit une URL d'image : autorise uniquement HTTPS ou un chemin relatif sûr (/...).
 */
export function sanitizeImageUrl(rawUrl) {
  if (typeof rawUrl !== 'string') return '';
  const trimmed = rawUrl.trim();
  if (!trimmed) return '';

  if (trimmed.startsWith('/') && !trimmed.startsWith('//')) {
    return trimmed;
  }

  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol === 'https:') {
      return parsed.toString();
    }
  } catch {
    return '';
  }

  return '';
}

/**
 * Vérifie qu'un numéro WhatsApp contient entre 8 et 15 chiffres au format international.
 */
export function isValidWhatsAppPhone(phone) {
  const digits = String(phone || '').replace(/[^0-9]/g, '');
  return digits.length >= 8 && digits.length <= 15;
}
